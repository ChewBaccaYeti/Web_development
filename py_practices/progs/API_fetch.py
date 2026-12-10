import requests

base_url = "https://pokeapi.co/api/v2/"


def get_poken_info(name):
    url = f"{base_url}/pokemon/{name}"
    response = requests.get(url)

    if response.status_code == 200:
        pokemon_data = response.json()
        # print(pokemon_data)
        return pokemon_data
    else:
        print(f"Failed to fetch data. {response}")


if __name__ == "__main__":
    pokemon_name = "pikachu"
    pokemon_info = get_poken_info(pokemon_name)

    if pokemon_info:
        print(
            f"Name: {pokemon_info['name'].capitalize()},\nID: {pokemon_info['id']},\nHeight: {pokemon_info['height']},\nWeight: {pokemon_info['weight']},"
        )
