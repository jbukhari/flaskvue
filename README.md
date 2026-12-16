# flaskvue

[GitHub template repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository#about-template-repositories) implementing a full web stack designed for rapid prototyping.

#### Stack:
* [Flask](https://flask.palletsprojects.com/en/stable/)
* [Vue 3](https://vuejs.org/guide/introduction.html)
* [MongoDB](https://www.mongodb.com/docs/) or other [Pymongo](https://pypi.org/project/pymongo/)-compatible database

#### Preconfigured tools:
* modern project/dependency management ([pyproject.toml](https://packaging.python.org/en/latest/guides/modernize-setup-py-project/) and [uv.lock](https://docs.astral.sh/uv/))
* configuration handling via override by environment variable
* API blueprint with schema validation ([Flask-RESTX](https://flask-restx.readthedocs.io/en/latest/) and [Pydantic](https://pydantic.dev/docs/))
* custom database [object-document mapper](https://www.mongodb.com/docs/drivers/odm/) 
* user authentication system ([Flask-Login](https://flask-login.readthedocs.io/en/latest/) and MongoDB)
* custom Flask commands blueprint
* server side unit testing with ([Pytest](https://docs.pytest.org/en/stable/))
* front end state management ([Pinia](https://pinia.vuejs.org/introduction.html))
* switchable JavaScript module code source location (remote vs local)
* CI/CD ([Github workflow](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows) and [Dockerfile](https://docs.docker.com/build/concepts/dockerfile/))

### Architecture
The Flask app serves the Vue app [without a build step](https://vuejs.org/guide/extras/ways-of-using-vue.html#standalone-script) via a standard [Jinja2](https://pypi.org/project/Jinja2/) HTML template. Components can make asynchronous calls to the API using [`fetch`](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) and share reactive state data using the [Pinia](https://pinia.vuejs.org/introduction.html) data store.

### Database
In order to enable the user authentication system, the developer must supply an environment variable containing read/write credentials for a database that [Pymongo](https://pypi.org/project/pymongo/) can interface with such as [MongoDB](https://www.mongodb.com/docs/), [FerretDB](https://docs.ferretdb.io/),  [AWS DocumentDB](https://aws.amazon.com/documentdb/), or [Azure Cosmos DB](https://azure.microsoft.com/en-us/products/cosmos-db#tabs-pill-bar-oc15bd_tab3)

---

<img width="1351" height="766" alt="image" src="https://github.com/user-attachments/assets/aeb500a8-505d-4077-9b88-e64838b37481" />
