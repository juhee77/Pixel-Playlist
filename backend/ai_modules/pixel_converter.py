from PIL import Image
import io

def pixelate_image(image_bytes: bytes, pixel_size: int = 16) -> io.BytesIO:
    """
    Convert an image to pixel art style.
    :param image_bytes: Raw image bytes
    :param pixel_size: Size of the pixel block (higher = more blocky)
    :return: BytesIO object containing the pixelated image
    """
    img = Image.open(io.BytesIO(image_bytes))
    
    # Resize down to small size
    small_img = img.resize(
        (img.size[0] // pixel_size, img.size[1] // pixel_size),
        Image.NEAREST
    )
    
    # Resize back up to original size
    pixel_img = small_img.resize(
        img.size,
        Image.NEAREST
    )
    
    # Quantize colors (optional, for more retro feel)
    pixel_img = pixel_img.quantize(colors=32) # Reduce to 32 colors
    
    # Save to buffer
    output_buffer = io.BytesIO()
    pixel_img.save(output_buffer, format="PNG")
    output_buffer.seek(0)
    
    return output_buffer
