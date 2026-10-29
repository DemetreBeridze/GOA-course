# 2) შექმენი კლასი Student, რომელსაც ექნება ატრიბუტები name და age. შექმენი კლასის ცვლადი total_students = 0. ყოველ ჯერზე, როდესაც ახალი სტუდენტი შეიქმნება (__init__), total_students უნდა გაიზარდოს 1-ით.

class Students:
    total_students =  0

    def __init__(self, name, age):
        self.name = name
        self.age = age
        Students.total_students += 1


student1 = Students("გიორგი", 20)
student2 = Students("ნინო", 21)
student3 = Students("დავითი", 22)

print(Students.total_students)


# 3) შექმენი კლასი Book ატრიბუტებით: title, author, year. 
# დაწერე @classmethod სახელად from_string, რომელიც მიიღებს სტრიქონს ფორმატით: "Title - Author - Year" 
# (მაგალითად: "1984 - George Orwell - 1949"), დაშლის მას და დააბრუნებს Book კლასის ახალ ობიექტს.
class Book:
    def __init__(self, title, author, year):
        self.title = title
        self.author = author
        self.year = year

    @classmethod
    def from_string(cls, book_str):
        title, author, year = book_str.split(" - ")
        return cls(title, author, year)


# 4) შექმენი კლასი Temperature, რომლის __init__ ინახავს ტემპერატურას ცელსიუსში (celsius).
# დაწერე @classmethod სახელად from_fahrenheit(cls, fahrenheit), რომელიც მიიღებს ტემპერატურას ფარენჰეიტში, გადაიყვანს ცელსიუსში (C = (F - 32) * 5/9) და დააბრუნებს Temperature-ის ახალ ობიექტს.
class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @classmethod
    def from_fahrenheit(cls, fahrenheit):
        celsius = (fahrenheit - 32) * 5 / 9
        return cls(celsius)


# 5) შექმენი კლასი Product ატრიბუტებით name და price.
# კლასს ჰქონდეს ცვლადი discount_rate = 0.0 (0%).
# დაწერე @classmethod სახელად set_discount_rate(cls, new_rate), რომელიც შეცვლის ფასდაკლების პროცენტს ყველა პროდუქტისთვის.
# დაწერე ობიექტის მეთოდი get_discounted_price(), რომელიც დააბრუნებს ფასს ფასდაკლების გათვალისწინებით.
class Product:
    discount_rate = 0.5

    def __init__(self, name, price):
        self.name = name
        self.price = price

    @classmethod
    def set_discount_rate(cls, new_rate):
        cls.discount_rate = new_rate

    def get_discounted_price(self):
        return self.price * (1 - Product.discount_rate)

p1 = Product("phone" , 1000)

print(p1.get_discounted_price())

# 6) შექმენი კლასი MathUtils.
# დაწერე @staticmethod სახელად is_even(number), რომელიც შეამოწმებს, არის თუ არა რიცხვი ლუწი (დააბრუნებს True ან False).
# დაწერე მეორე @staticmethod სახელად factorial(n), რომელიც დააბრუნებს გადაცემული რიცხვის ფაქტორიალს.
import math

class MathUtils:
    @staticmethod
    def is_even(number):
        return number % 2 == 0
    @staticmethod
    def factorial(num):
        return math.factorial(num)


print(MathUtils.is_even(4))   #  True
print(MathUtils.is_even(7))   #  False
print(MathUtils.factorial(2))
print(MathUtils.factorial(5))
# 7) შექმენი კლასი Validator.
# დაწერე @staticmethod სახელად is_valid_email(email), რომელიც შეამოწმებს, შეიცავს თუ არა სტრინგი @ და . სიმბოლოებს და არ არის თუ არა ცარიელი. მეთოდმა უნდა დააბრუნოს True ან False.
class Validator:
    @staticmethod
    def is_valid_email(email):
        if not email:
            return False
        return "@" in email and "." in email


print(Validator.is_valid_email("test@example.com")) 
print(Validator.is_valid_email("invalid-email.com"))













# 8) შექმენი კლასი DateHelper.
# დაწერე @staticmethod სახელად is_leap_year(year), რომელიც დაადგენს, არის თუ არა წელი ნაკიანი (ნაკიანია წელი, რომელიც იყოფა 4-ზე, მაგრამ არ იყოფა 100-ზე, გარდა იმ შემთხვევისა, როცა იყოფა 400-ზე).
class DateHelper:
    @staticmethod
    def is_leap_year(year):
        if (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0):
            return True
        return False


print(DateHelper.is_leap_year(2024))

# 9) შექმენი კლასი SecurityUtils.
# დაწერე @staticmethod სახელად check_password_strength(password), რომელიც დააბრუნებს "Strong", თუ პაროლი არის მინიმუმ 8 სიმბოლო და შეიცავს როგორც ციფრებს, ასევე ასოებს. წინააღმდეგ შემთხვევაში დააბრუნებს "Weak".



# 10) შექმენი კლასი TextFormatter.
# დაწერე @staticmethod სახელად clean_text(text), რომელიც ტექსტს ჩამოაცილებს ზედმეტ space-ებს დასაწყისსა და ბოლოში და ყველა ასოს გადაიყვანს lowercase-ში.
# დაწერე @staticmethod სახელად count_words(text), რომელიც დააბრუნებს ტექსტში სიტყვების რაოდენობას.
