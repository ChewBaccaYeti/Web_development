def format_name(f_name, l_name):
    """_summary_ ->
    Take 2 arguments as strings and format them in title case notation.
    
    Args:
        f_name (_type_): _str_
        l_name (_type_): _str_

    Returns:
        _type_: _str_
    """ ""
    input_f_name = input("Enter your first name ->\n")
    input_l_name = input("Enter your last name ->\n")

    if len(input_f_name) == 0 or len(input_l_name) == 0:
        return "You didn't provide valid name."

    f_name = input_f_name.title()
    l_name = input_l_name.title()

    print(f"Hello, {f_name} {l_name}")

    def func_1(text):
        return text + text

    def funct_2(text):
        return text.title()

    output = func_1(funct_2("hEyHOi!"))
    print(output)


format_name("VeNeDyKt", "MiTiShOv")
