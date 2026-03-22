import Map "mo:core/Map";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Set "mo:core/Set";
import Int "mo:core/Int";
import Order "mo:core/Order";

actor {
  type Word = {
    id : Nat;
    word : Text;
    definition : Text;
    example : Text;
    partOfSpeech : Text;
    category : Text;
    difficulty : Text;
  };

  module  Word {
    public func compare(word1 : Word, word2 : Word) : Order.Order {
      Nat.compare(word1.id, word2.id);
    };
  };

  type UserProgress = {
    xp : Nat;
    streak : Nat;
    favoritedWords : [Nat];
  };

  let words = Array.tabulate(
    20,
    func(i) {
      {
        id = i;
        word = "Word" # i.toText();
        definition = "Definition" # i.toText();
        example = "Example sentence " # i.toText();
        partOfSpeech = "Noun";
        category = "General";
        difficulty = "Easy";
      };
    },
  ).sort();

  let userProgress = Map.empty<Principal, (Nat, Nat, Set.Set<Nat>)>();

  func getOrCreateUserProgress(user : Principal) : (Nat, Nat, Set.Set<Nat>) {
    switch (userProgress.get(user)) {
      case (?progress) { progress };
      case (null) {
        let newProgress = (0, 0, Set.empty<Nat>());
        userProgress.add(user, newProgress);
        newProgress;
      };
    };
  };

  public query ({ caller }) func getUserProgress() : async UserProgress {
    let (xp, streak, favorites) = getOrCreateUserProgress(caller);
    {
      xp;
      streak;
      favoritedWords = favorites.toArray();
    };
  };

  public shared ({ caller }) func addXP(amount : Nat) : async () {
    let (xp, streak, favorites) = getOrCreateUserProgress(caller);
    userProgress.add(caller, (xp + amount, streak, favorites));
  };

  public shared ({ caller }) func toggleFavorite(wordId : Nat) : async () {
    let (xp, streak, favorites) = getOrCreateUserProgress(caller);
    if (favorites.contains(wordId)) {
      favorites.remove(wordId);
    } else {
      favorites.add(wordId);
    };
    userProgress.add(caller, (xp, streak, favorites));
  };

  public query ({ caller }) func getFavorites() : async [Word] {
    let (_, _, favorites) = getOrCreateUserProgress(caller);
    words.filter(func(word) { favorites.contains(word.id) });
  };

  public query ({ caller }) func getWordOfTheDay() : async Word {
    let now = Time.now();
    let dayIndex = Int.abs(now / (24 * 60 * 60 * 1000000000)) % words.size();
    words[dayIndex];
  };

  public query ({ caller }) func getWords() : async [Word] {
    words;
  };

  public query ({ caller }) func searchWords(searchQuery : Text) : async [Word] {
    words.filter(
      func(word) {
        word.word.contains(#text(searchQuery)) or word.definition.contains(#text(searchQuery));
      }
    );
  };

  public query ({ caller }) func getQuizWords(count : Nat) : async [Word] {
    let size = words.size();
    let actualCount = Nat.min(count, size);
    if (actualCount == 0) { return [] };
    words.sliceToArray(0, actualCount);
  };
};
