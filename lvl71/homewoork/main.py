class Admin:

  def __init__(self, username, email):
    self.username = username
    self.email = email


class User(Admin):

  def __init__(self, username, email, password):
    # super()-ის მეშვეობით ვუძახით მშობელი (Admin) კლასის კონსტრუქტორს
    super().__init__(username, email)
    self.password = password


# ტესტირება:
admin_user = User("giorgi123", "giorgi@gmail.com", "secret123")
print(admin_user.username)  # giorgi123
print(admin_user.email)  # giorgi@gmail.com
print(admin_user.password)  # secret123


class MyInfo:

  def __init__(self, name, age, address):
    self.name = name
    self.__age = age  # დაფარული ატრიბუტი (private)
    self.__address = address  # დაფარული ატრიბუტი (private)

  # კლასის მეთოდი დაფარული მონაცემების გამოსატანად
  def get_private_info(self):
    return f"Age: {self.__age}, Address: {self.__address}"


# ტესტირება:
person = MyInfo("ნიკა", 25, "თბილისი")

# 1. კლასის მეთოდის გამოყენებით:
print(person.get_private_info())  # Age: 25, Address: თბილისი

# 2. Name Mangling-ის გამოყენებით (პირდაპირი წვდომა შეცვლილი სახელით):
print(person._MyInfo__age)  # 25
print(person._MyInfo__address)  # თბილისი


class Apartment:
  # კლასის ცვლადი (საერთო ყველა ბინისთვის)
  discount_rate = 0.0  # 0%

  def __init__(self, address, price):
    self.address = address
    self.price = price

  # კლასის მეთოდი, რომელიც ცვლის ფასდაკლებას მთელი კლასისთვის
  @classmethod
  def set_discount_rate(cls, new_rate):
    cls.discount_rate = new_rate

  # ობიექტის მეთოდი, რომელიც აბრუნებს ფასს ფასდაკლების გათვალისწინებით
  def get_discounted_price(self):
    return self.price * (1 - self.discount_rate)


# ტესტირება:
apt1 = Apartment("ჭავჭავაძის გამზირი", 100000)
apt2 = Apartment("მელიქიშვილის ქუჩა", 80000)

# სანამ ფასდაკლება არ გვაქვს (0%):
print(apt1.get_discounted_price())  # 100000.0

# ვცვლით ფასდაკლებას 10%-ით (0.1) ყველა ბინისთვის:
Apartment.set_discount_rate(0.1)

# ვამოწმებთ განახლებულ ფასებს:
print(apt1.get_discounted_price())  # 90000.0
print(apt2.get_discounted_price())  # 72000.0