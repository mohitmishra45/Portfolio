import os

file_path = r'c:\Users\mohit\OneDrive\Desktop\Portfolio\client\public\assets\CV.pdf'

if os.path.exists(file_path):
    with open(file_path, 'rb') as f:
        data = f.read()
    
    # Find the start of the PDF header
    start_index = data.find(b'%PDF-')
    
    if start_index > 0:
        # Strip leading corruption
        fixed_data = data[start_index:]
        with open(file_path, 'wb') as f:
            f.write(fixed_data)
        print(f"Successfully repaired PDF. Removed {start_index} bytes of leading corruption.")
    elif start_index == 0:
        print("PDF header already at the start. No leading corruption found.")
    else:
        print("Could not find %PDF- header in the file.")
else:
    print(f"File not found: {file_path}")
