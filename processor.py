def process(inputs):
    image_list = []
    for key in ["front", "back", "left", "right"]:
        val = inputs.get(key)
        if val is not None:
            image_list.append(val)
    return {"images": image_list}