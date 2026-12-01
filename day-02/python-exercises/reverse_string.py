text = input("Enter a string: ")

reverse = ""

for i in text:
    reverse = i + reverse

print("Original String:", text)
print("Reverse String:", reverse)