# VocabBoost

## Current State
New project. No existing application files.

## Requested Changes (Diff)

### Add
- Word of the Day feature with definition, example, phonetics
- Flashcard quiz system (multiple choice + type-in modes)
- Vocabulary search and browse
- Progress tracking with XP points and streaks
- Favorites/saved words list
- Word categories/topics
- Quiz history

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan

### Backend (Motoko)
- `Word` type: id, word, definition, example, partOfSpeech, phonetics, category, difficulty
- `UserProgress` type: userId, xp, streak, lastActiveDate, favoritedWords, quizHistory
- `QuizResult` type: wordId, correct, timestamp
- Functions:
  - `getWordOfTheDay()` - returns word based on day
  - `getWords(category, difficulty)` - filtered word list
  - `searchWords(query)` - search by word/definition
  - `getCategories()` - list categories
  - `getUserProgress()` - get user stats
  - `updateProgress(xp, streak)` - update after quiz
  - `favoriteWord(wordId)` - toggle favorite
  - `getFavorites()` - list favorited words
  - `recordQuizResult(results)` - save quiz history
  - `getQuizWords(count, category)` - random words for quiz

### Frontend
- Landing/Home: Word of the Day card + stats overview + quick navigation
- Flashcards page: swipeable cards with front/back flip
- Quiz page: multiple choice quiz with XP rewards
- Vocabulary page: searchable/filterable word list
- Progress page: streak, XP, quiz history charts
- Favorites page: saved words
- Navigation: bottom tab bar (mobile-first)
