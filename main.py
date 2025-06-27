#!/usr/bin/env python3

from inventory import Inventory

from flask import Flask
from flask_restful import Resource, Api

app = Flask(__name__)
api = Api(app)
inv = Inventory()


class GetCount(Resource):
    def get(self):
        return {"count": inv.get_item_count()}


api.add_resource(GetCount, "/stats")

if __name__ == "__main__":
    app.run(debug=True)
