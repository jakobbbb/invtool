import openpyxl
import pandas as pd
import json
import os
import time
from datetime import datetime
from openpyxl import Workbook
from openpyxl.styles import Font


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
        self.save_xlsx()

    def save(self):
        self.save_json()
        self.save_xlsx()

    def save_json(self):
        with open(self.json_path, "w+") as f:
            f.write(json.dumps(self.objects, indent=4))

    def save_xlsx(self):
        wb = Workbook()
        ws = wb.active

        if ws is None:
            raise Exception("Workbook worksheet should not be None")

        header = [
            "Inventarliste BUW / VR",
            f"Erstellt am {datetime.now().strftime("%d.%m.%Y")}",
        ]
        ws.append(header)
        ws.append([])
        ws["A1"].font = Font(bold=True)

        columns = [
            "Inventarnummer",
            "Langbezeichnung",
            "Fabriknummer",
        ]
        ws.append(columns)

        for item_id, data in self.objects.items():
            column = [
                item_id,
                data["name"],
                data["serial"],
            ]
            ws.append(column)

        wb.save("inventory.xlsx")

    def get_name(self, number):
        try:
            return str(
                self.old[self.old["Unnamed: 1"] == number][
                    "Unnamed: 2"
                ].values[0]
            )
        except IndexError:
            if number in self.objects.keys():
                return self.objects[number]["name"]
            return None

    def get_serial(self, number):
        try:
            serial = str(
                self.old[self.old["Unnamed: 1"] == number][
                    "Unnamed: 4"
                ].values[0]
            )
            return serial if serial != "nan" else None
        except IndexError:
            if number in self.objects.keys():
                return self.objects[number]["serial"]
            return None

    def register_object(self, number, name=None, serial=None):
        if number in self.objects.keys():
            print(f"Already registered {number}!")
            return

        if name is None:
            name = self.get_name(number)

        if serial is None:
            serial = self.get_serial(number)

        self.objects[number] = {
            "name": name,
            "time_registered": time.time(),
            "serial": serial,
        }
        print(f"Registered '{name}'")
        self.save()

    def delete_object(self, number):
        if number not in self.objects.keys():
            return False

        print(f"Deleted {number}")
        self.objects.pop(number)
        return True

    def get_item(self, number):
        return {number: self.objects[number]}

    def get_item_count(self):
        return len(self.objects)
