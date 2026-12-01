# Pytest fixtures

from collections.abc import Generator

import pytest
from flask import Flask
from flask.testing import FlaskClient, FlaskCliRunner
from flask_login import FlaskLoginClient
from mongomock import MongoClient

from flaskvue.app import APP
from flaskvue.config import Config
from flaskvue.db import DB, User


@pytest.fixture()
def db() -> Generator[DB]:
    # Yields a DB instance then drops the database
    
    db = DB()
    assert isinstance(db.client, MongoClient) # DB uses a mock database if this is a testing environment
    
    # Prepopulate test data here if needed

    yield db
    db.client.drop_database(Config.DATABASE_NAME)

@pytest.fixture()
def app() -> Generator[Flask]:
    APP.config.update({
        "TESTING": True,
    })

    # Setup here

    yield APP

    # Cleanup here

@pytest.fixture()
def client(app) -> FlaskClient:
    return app.test_client()

@pytest.fixture()
def runner(app) -> FlaskCliRunner:
    return app.test_cli_runner()

@pytest.fixture()
def user(db) -> Generator[User]:
    User.collection = db.get_collection('test')

    yield User.add_user('test', 'pw')
    User.collection.delete_many({})

@pytest.fixture()
def client_logged_in(app, user) -> FlaskClient:
    # Returns a Flask test client with a user already logged in

    app.test_client_class = FlaskLoginClient
    user = User.add_user('x', 'yz')

    return app.test_client(user=user)


