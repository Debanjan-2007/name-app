from pathlib import Path


def get_data():
    names_file = Path(__file__).with_name("names.txt")
    return names_file.read_text(encoding="utf-8").splitlines()
    