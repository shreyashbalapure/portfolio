import PyPDF2

# Open the PDF file
with open('ShreyashBalapure0601.pdf', 'rb') as file:
    reader = PyPDF2.PdfReader(file)
    text = ''
    # Extract text from each page
    for page in reader.pages:
        text += page.extract_text() + '\n'

# Save the extracted text to a file
with open('resume_parsed.txt', 'w', encoding='utf-8') as output_file:
    output_file.write(text)

print("Parsed successfully!")
