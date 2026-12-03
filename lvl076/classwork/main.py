# 1) დაწერეთ მოცემული პროგრამა match case-ით. მოცემული გაქვთ ცვლადი month, რომელშიც შეინახავთ რომელიმე თვეს. თქვენი დავალებაა შეამოწმოთ month ცვლადი და მის მიხედვით დააბრუნოთ რომელი სეზონია (spring, summer, fall, winter). გამოიყენეთ დღეს ნასწავლი მასალა.

month = "jule"

match month:
    case "december" | "january" | "february":
        print ("WINTER")
    case "march" | "april" | "may":
        print("SPRING")
    case "june" | "jule" | "agust":
        print ("SUMMER")
    case "september" | "october" | "november":
        print("FALL")


print(month)