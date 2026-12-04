Movie Watchlist
GitHub: https://github.com/dakota-holsten/Movie-Watchlist

Movie properties:
Each movie is stored as an object with three properties. The title
is a string typed into the form, the genre is a string chosen from
the dropdown, and watched is a Boolean that starts as false when a
movie is added. All of the movies are kept in the movies array
inside the watchlist object.

Methods:
The watchlist object has two methods. toggleWatched(index) flips the
watched property of the movie at that index, so true becomes false
and false becomes true. removeMovie(index) uses splice to remove only
that one movie from the array. Every button click follows the same
order: change the array, save the array, then call renderMovies() to
rebuild the list on the page.

Saving and loading:
The watchlist is saved in localStorage under the key
"watchlist-movies". Since localStorage can only store strings,
saveMovies() uses JSON.stringify to turn the array into text, and
loadMovies() uses JSON.parse to turn it back into an array when the
page loads. Only watchlist.movies is saved, because JSON cannot store
functions, so the methods stay in the JavaScript file. If nothing has
been saved yet, loadMovies() leaves the array empty.