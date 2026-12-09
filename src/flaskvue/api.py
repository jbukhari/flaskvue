# API routes defined using Flask-RESTX and imported into the main app via
# Blueprint.

import json

from flask import Blueprint, Response, abort, jsonify, request
from flask_restx import Api, Resource
from pydantic import ValidationError

from flaskvue import models

API = Api(Blueprint('api', __name__), version='1.0', doc='/')
NS = API.namespace('v1')

@NS.route('/records')
class Records(Resource):
    @NS.doc(description='List records')
    def get(self):
        data = [{'id': 1}]
        return jsonify(data)
    
    @NS.doc(description='Create record')
    @NS.expect(models.Record.model())
    def post(self):
        data = json.loads(request.data)
        
        try:
            models.Record.model_validate(data)
        except ValidationError as e:
            abort(400, str(e))
            
        return Response(status=201)
    
@NS.route('/record/<string:record_id>')
class Record(Resource):
    @NS.doc(description='Get record')
    def get(self, record_id):
        return jsonify({'id': record_id})