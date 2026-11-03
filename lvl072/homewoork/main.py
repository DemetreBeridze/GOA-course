# ==========================================
# --- 2) Tuple Unpacking ---
# ==========================================
print("--- 2) Tuple Unpacking ---")
# Tuple unpacking ეწოდება პროცესს, როდესაც tuple-ის ელემენტებს ერთიანად, ერთი ნაბიჯით ვანაწილებთ ცვლადებზე.

# მაგ 1
person = ("გიორგი", 25, "თბილისი")
name, age, city = person
print(f"სახელი: {name}, ასაკი: {age}, ქალაქი: {city}")

# მაგ 2 Asterisk 
numbers = (1, 2, 3, 4, 5)
first, *rest = numbers
print(f"პირველი: {first}, დანარჩენი (rest): {rest}")

print("--------------------------------------")

# --- 3) info Tuple ; Unpacking ---

print("3 info Tuple და მისი Unpacking")
info = ("დემეტრე", 21, "თბილისი")
name, age, address = info

print(f"მონაცემები: {info}")
print(f" სახელი: {name}, ასაკი: {age}, მისამართი: {address}")

print("--------------------------------------")

# 4) 

print("4) Tuple მთელი და წილადი რიცხვებით")
numbers_tuple = (10, 5.5, 3.14, 20, 7.8)
num1, *rest = numbers_tuple

print(f"პირველი ელემენტი (num1): {num1}")
print(f"დანარჩენი ელემენტები (*rest): {rest}")

print("--------------------------------------")

# 5) Set-ის ძირითადი განმასხვავებელი თვისებები 

# 1. არეულია (Unordered): ელემენტებს ფიქსირებული ინდექსები არ აქვთ.
# 2. არ შეიცავს დუბლიკატებს (Unique): ავტომატურად შლის განმეორებად მნიშვნელობებს.


#6) Set-ის შექმნა დუბლიკატებით 

numbers_set = {1, 2, 3, 4, 5, 2, 5, 6, 7, 1}
print(f"Set-ის შედეგი : {numbers_set}")
# (დუბლიკატები ავტომატურად წაიშალა)

print("--------------------------------------")

# 7) Array-ს გადაქცევა Set-ად 

arr = [1, 2, 2, 3, 4, 4, 5]
unique_set = set(arr)

print(f"საწყისი მასივი: {arr}")
print(f"გადაკეთებული Set ად: {unique_set}")

print("--------------------------------------")

#  8)  ფილმების სეტი


favorite_movies = {"Inception", "Interstellar", "The Dark Knight", "Matrix", "Memento"}

print(f"ფილმების სეტი: {favorite_movies}")
print(f"სეტში ელემენტების რაოდენობა : {len(favorite_movies)}")

print("--------------------------------------")

#  9) კვირის დღეების სეტი და for ციკლი 

days_set = {"Monday", "Tuesday", "Wednesday", "Thursday", "Friday"}

for day in days_set:
    print(f"დღე: {day}")
print()

print("--------------------------------------")

# -10) სეტების გაერთიანება (.union()) 

football_players = {'დათო', 'ნიკა', 'ლუკა', 'ლიკა'}
basketball_players = {'ანი', 'ლუკა', 'მარიამი', 'ნიკა'}

all_unique_players = football_players.union(basketball_players)

print(football_players)
print(basketball_players)
print(f"გაერთიანებული : {all_unique_players} (სულ: {len(all_unique_players)} მოსწავლე)\n")


# 11) ტექნოლოგიების შედარება (.difference())

wishlist = {"Python", "React", "TypeScript", "Docker", "Node.js"}
learned = {"Python", "React"}

remaining_to_learn = wishlist.difference(learned)
print(f" დარჩენილი : {remaining_to_learn}\n")

print("--------------------------------------")

#12) ონლაინ მაღაზიის კალათის გასუფთავება 

cart = {101, 204, 305}
print(f"კალათა გასუფთავებამდე: {cart}")

cart.clear()  # წაშლის სეტის ყველა ელემენტს
print(f"კალათა გასუფთავების შემდეგ: {cart}")

print("--------------------------------------")

# Dictionary: 
favorite_player = {
    'name': 'Lionel Messi',
    'country': 'Argentina',
    'goals_count': 850
}

print(f"ფეხბურთელი : {favorite_player['name']}")
print(f"ქვეყანა: {favorite_player['country']}")
print(f"გოლების რაოდენობა: {favorite_player['goals_count']}\n")


print("--------------------------------------")

# --- 12) სტუდენტების Dictionary და List Comprehension ---


students_grades = {
    'გიორგი': 85,
    'ნინო': 45,
    'ლუკა': 92,
    'მარიამი': 38,
    'დათო': 60
}

# ახალი სტუდენტის დამატება და არსებულის განახლება
students_grades['ანი'] = 75  # ახალი
students_grades['ნინო'] = 55  # განახლება

# List comprehension იმ სტუდენტების ასარჩევად, რომელთა ქულა > 50-ზე
top_students = [name for name, grade in students_grades.items() if grade > 50]

print(f"განახლებული : {students_grades}")
print(f"სტუდენტები 50-ზე მეტი ნიშნით: {top_students}")


print("--------------------------------------")
#13) რიცხვების კვადრატები და ლუწების ფილტრაცია 

numbers_list = [1, 2, 3, 4, 5, 6, 7, 8]

# კვადრატების სია
squares = [x ** 2 for x in numbers_list]

# მხოლოდ ლუწი კვადრატები
even_squares = [x ** 2 for x in numbers_list if (x ** 2) % 2 == 0]

print(f"საწყისი სია: {numbers_list}")
print(f"კვადრატების სია: {squares}")
print(f"მხოლოდ ლუწი კვადრატები: {even_squares}\n")


print("--------------------------------------")
# 14) სიტყვები, რომელთა სიგრძე აღემატება 4-ს 

words = ["Python", "AI", "Development", "Code", "Learning", "Data"]
long_words = [word for word in words if len(word) > 4]

print(f"ყველა სიტყვა: {words}")
print(f"სიტყვები, რომელთა სიგრძე > 4: {long_words}")



# --- 15) პროდუქტები და ფასები (> 3 დოლარზე) ---

product_prices = {
    'Apple': 1.5,
    'Laptop': 800.0,
    'Notebook': 2.5,
    'Mouse': 25.0,
    'Pen': 1.0
}

# List comprehension ფასების მიხედვით პროდუქტების სახელების გამოსატანად
expensive_products = [item for item, price in product_prices.items() if price > 3.0]

print(f"პროდუქტების ლექსიკონი: {product_prices}")
print(f"პროდუქტები, რომელთა ფასი 3 დოლარზე მეტია: {expensive_products}")

print("--------------------------------------")