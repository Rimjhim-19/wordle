def load_words(filename):
    with open(filename, "r") as file:
        return [
            word.strip().upper()
            for word in file
            if len(word.strip()) == 5
        ]


words = load_words("answers.txt")
valid_words = set(load_words("guesses.txt"))