import os
from PIL import Image

source_image = r"C:\Users\Saiyyad Zaki Ali\.gemini\antigravity-ide\brain\e5183102-c064-483c-abf5-1f2842e13598\hertzymetry_app_icon_1781960749715.png"
res_dir = r"D:\Startup\hertzymetry-app\android\app\src\main\res"

sizes = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
}

if not os.path.exists(source_image):
    print("Source image not found.")
    exit(1)

try:
    img = Image.open(source_image)
    
    # We will save both ic_launcher.png and ic_launcher_round.png
    for folder, size in sizes.items():
        folder_path = os.path.join(res_dir, folder)
        if not os.path.exists(folder_path):
            os.makedirs(folder_path)
            
        resized = img.resize((size, size), Image.Resampling.LANCZOS)
        
        # Save square/standard icon
        resized.save(os.path.join(folder_path, "ic_launcher.png"))
        
        # Save round icon (same image for now, standard design)
        resized.save(os.path.join(folder_path, "ic_launcher_round.png"))
        print(f"Generated {size}x{size} icons for {folder}")
        
    print("Successfully replaced Android app icons!")
except Exception as e:
    print(f"Error: {e}")
