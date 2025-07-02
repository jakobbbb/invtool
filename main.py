#!/usr/bin/env python3

from inventory import Inventory

from flask import Flask, redirect
from flask_restful import Resource, Api, reqparse
import os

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

    def delete(self, item_id):
        return {"id": item_id, "deleted": inv.delete_object(item_id)}


class ItemData(Resource):
    parser = reqparse.RequestParser()
    parser.add_argument("name")
    parser.add_argument("serial")

    def get(self, item_id):
        return {
            "name": inv.get_name(item_id),
            "serial": inv.get_serial(item_id),
        }

    def put(self, item_id):
        args = self.parser.parse_args()
        inv.register_object(item_id, args["name"], args["serial"])
        return inv.get_item(item_id)


api.add_resource(GetCount, "/stats")
api.add_resource(Item, "/item/<item_id>")
api.add_resource(ItemData, "/itemdata/<item_id>")


def env_or_default(envvar: str, default: str):
    if envvar in os.environ:
        return os.environ[envvar]
    else:
        return default


if __name__ == "__main__":
    host = env_or_default("FLASK_HOST", "127.0.0.1")
    port = env_or_default("FLASK_PORT", "5000")
    app.run(
        host=host,
        port=int(port),
    )
    app.run(debug=True)
