class Building:
    city = None
    year = None

    def __init__(self, city, year):
        self.city = city
        self.year = year

    def get_info(self):
        print(f"City: {self.city}, Year: {self.year}")


class EducationalFacility(Building):
    pupils = 0

    def __init__(self, pupils, city, year):
        super(EducationalFacility, self).__init__(city, year)
        self.pupils = pupils
        
    def get_info(self):
        print(f"Pupils: {self.pupils}, City: {self.city}, Year: {self.year}")


class School(EducationalFacility):
    loyal_behaviour = True

    def __init__(self, loyal_behaviour, pupils, city, year):
        super(School, self).__init__(pupils, city, year)
        self.loyal_behaviour = loyal_behaviour
    
    def get_info(self):
        super().get_info()
        print(f"Behaviour: {self.loyal_behaviour}")


class House(Building):
    family_members = 0

    def __init__(self, family_members, city, year):
        super(House, self).__init__(city, year)
        self.family_members = family_members


edu_fac = EducationalFacility(100, "Kyiv", 2021)
edu_fac.get_info()

school = School(True, 100, "Kyiv", 2021)
school.get_info()

house = House(4, "Kharkiv", 2011)
house.get_info()
