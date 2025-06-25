#!/usr/bin/env python3

from sys import argv
import pandas as pd
from dataclasses import dataclass
import json
import os
import websockets
import asyncio


class Inventory:
    def __init__(self):
        self.old = pd.ExcelFile(
            "BUW VR Inventar 43305000 - 20-10-2023.xlsx"
        ).parse("inventarliste_sub")
        self.objects = {}
        self.json_path = "inventory.json"
        if os.path.exists(self.json_path):
            with open(self.json_path, "r") as f:
                self.objects = json.loads(f.read())

    def __del__(self):
        self.save()

    def save(self):
        with open(self.json_path, "w+") as f:
            f.write(json.dumps(self.objects))

    def get_name(self, number):
        try:
            return str(
                self.old[self.old["Unnamed: 1"] == number][
                    "Unnamed: 2"
                ].values[0]
            )
        except IndexError:
            return input(f"Name for '{number}': ")

    def register_object(self, number):
        if number in self.objects.keys():
            print(f"Already registered {number}!")
            return

        name = self.get_name(number)
        self.objects[number] = name
        print(f"Registered '{name}'")
        self.save()


inv = Inventory()


async def callback(websocket):
    async for message in websocket:
        inv.register_object(message)


async def main():
    async with websockets.serve(callback, "0.0.0.0", 1337):
        await asyncio.Future()


if __name__ == "__main__":
    asyncio.run(main())
