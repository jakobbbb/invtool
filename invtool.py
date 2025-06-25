#!/usr/bin/env python3

from sys import argv
import pandas as pd
from dataclasses import dataclass
import json
import os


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


def main():
    inv = Inventory()
    inv.register_object("1901905")
    inv.register_object("19019046")


if __name__ == "__main__":
    main()
