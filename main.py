#!/usr/bin/env python3

from inventory import Inventory

from flask import Flask, redirect
from flask_restful import Resource, Api, reqparse

app = Flask(__name__)
api = Api(app)
inv = Inventory()


@app.route("/")
def get_index():
    return redirect("static/invtool.html", code=302)


class GetCount(Resource):
    def get(self):
        return {"count": inv.get_item_count()}


class Item(Resource):
    def get(self, item_id):
        return inv.get_item(item_id)

    def put(self, item_id):
        inv.register_object(item_id)
        return self.get(item_id)


class ItemName(Resource):
    parser = reqparse.RequestParser()
    parser.add_argument("name")

    def get(self, item_id):
        return {"name": inv.get_name(item_id)}

    def put(self, item_id):
        args = self.parser.parse_args()
        inv.register_object(item_id, args["name"])
        return inv.get_item(item_id)


api.add_resource(GetCount, "/stats")
api.add_resource(Item, "/item/<item_id>")
api.add_resource(ItemName, "/itemname/<item_id>")

if __name__ == "__main__":
    app.run(debug=True)
