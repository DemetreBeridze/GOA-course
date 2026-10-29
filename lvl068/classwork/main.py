# 1) შექმენით Movie კლასი(movieTitle, director, year).
# გამოიყენეთ @classmethod, რომ f სტრინგით გამოიტანოთ display_info ფუნქციით ფილმის მონაცემები.


class Movie:
    def __init__(self, movieTitle, director, year):
        self.movieTitle = movieTitle
        self.director = director
        self.year = year

    @classmethod
    def displayinfo(cls, movieTitle, director, year):
        return f"{movieTitle} , by {director} , came out in {year}"


print(Movie.displayinfo("Gone Girl" , "David Fincher" , 2015))


# 2) შექმენით Profile კლასი (username, creationDate).
# გამოიყენეთ @staticmethod, რომ f სტრინგით გამოიტანოთ get_user_info მეთოდით მომხმარებლის პროფილის მონაცემები.
        

class Profile:
    def __init__(self,username, creationDate):
        self.username = username
        self.creationDate = creationDate


    @staticmethod
    def get_user_info(username, creationDate):
        return f"{username}, crated in {creationDate}"

print(Profile.get_user_info("Demetre", 2025))