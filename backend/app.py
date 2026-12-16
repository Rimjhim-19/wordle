from flask import Flask, jsonify, request
from flask_cors import CORS
import random
import uuid
from words import words, valid_words
app = Flask(__name__)
CORS(app)
games = {} #dictionary that will store our game sessions 


@app.route("/")
def home():
    return "Wordle backend is running"

def evaluate_guess(secret_word, guess):
    colours = ["grey"] * 5
    for i in range(5):
        if guess[i] == secret_word[i]:
            colours[i] = "green"
    remaining_letters = {}
    for i in range(5):
        if colours[i] != "green":
            remaining_letters[secret_word[i]] = remaining_letters.get(secret_word[i], 0) + 1
    for i in range(5):
        if colours[i] != "green":
            if remaining_letters.get(guess[i], 0) > 0:
                colours[i] = "yellow"
                remaining_letters[guess[i]] -= 1        
    return colours

@app.route("/api/new-game", methods=["POST"])
def new_game():
    secret_word = random.choice(words)
    game_id = str(uuid.uuid4())
    games[game_id]={
        "secret_word": secret_word,
        "attempts": 6,
        "won": False
    }
    return jsonify({
        "game_id": game_id
    })

@app.route("/api/guess", methods = ["POST"])
def make_guess():
    data = request.get_json()
    if not data:
        return jsonify({"error": "No data received"}), 400
    game_id = data.get("game_id")
    guess = data.get("guess", "")
    if not isinstance(guess, str):
        return jsonify({"error": "Guess must be text"}), 400
    guess = guess.strip().upper()
    if len(guess) != 5 or not guess.isalpha():
        return jsonify({"error": "Enter a valid five-letter guess"}), 400
    if guess not in valid_words:
            return jsonify({"error": "Enter a valid five-letter guess"}), 400
    if game_id not in games:
        return jsonify({"error": "Invalid game ID"}), 404
    
    current_game = games[game_id]
    if current_game["won"]:
        return jsonify({"error": "Game already won"}), 400
    if(current_game["attempts"]<=0):
        return jsonify({"error": "No attempts remaining"}), 400
    
    secret_word = current_game["secret_word"]
    colours = evaluate_guess(secret_word, guess)
    current_game["attempts"] -= 1
    won = guess == secret_word
    if won:
        current_game["won"] = True
    game_over = current_game["attempts"] == 0 and not won
    
    return jsonify({
        "colours": colours,
        "won": won,
        "game_over": game_over,
        "attempts_remaining": current_game["attempts"],
        "secret_word": secret_word if game_over else None
    })

#print(evaluate_guess("APPLE", "ALLEY"))

if __name__== "__main__":
    app.run(debug=True, port= 5000)