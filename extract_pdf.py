import PyPDF2
import json

pdf_path = '/vercel/sandbox/uploads/Presentation5.pdf'

with open(pdf_path, 'rb') as file:
    pdf_reader = PyPDF2.PdfReader(file)
    
    content = {
        'num_pages': len(pdf_reader.pages),
        'slides': []
    }
    
    for i, page in enumerate(pdf_reader.pages):
        text = page.extract_text()
        content['slides'].append({
            'slide_number': i + 1,
            'content': text
        })
    
    print(json.dumps(content, indent=2))
