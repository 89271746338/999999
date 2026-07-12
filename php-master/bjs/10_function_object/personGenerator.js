const personGenerator = {
    surnameJson: `{  
        "count": 15,
        "list": {
            "id_1": "Иванов",
            "id_2": "Смирнов",
            "id_3": "Кузнецов",
            "id_4": "Васильев",
            "id_5": "Петров",
            "id_6": "Михайлов",
            "id_7": "Новиков",
            "id_8": "Федоров",
            "id_9": "Кравцов",
            "id_10": "Николаев",
            "id_11": "Семёнов",
            "id_12": "Славин",
            "id_13": "Степанов",
            "id_14": "Павлов",
            "id_15": "Александров",
            "id_16": "Морозов"
        }
    }`,
    firstNameMaleJson: `{
        "count": 10,
        "list": {     
            "id_1": "Александр",
            "id_2": "Максим",
            "id_3": "Иван",
            "id_4": "Артем",
            "id_5": "Дмитрий",
            "id_6": "Никита",
            "id_7": "Михаил",
            "id_8": "Даниил",
            "id_9": "Егор",
            "id_10": "Андрей"
        }
    }`,

     firstPatronymicMaleJson: `{
        "count": 10,
        "list": { 
            "id_1": "Александрович",
            "id_2": "Степановнович",
            "id_3": "Витальевич",
            "id_4": "Николаевич",
            "id_5": "Дмитриевич",
            "id_6": "Юрьевич",
            "id_7": "Алексеевич",
            "id_8": "Иванович",
            "id_9": "Евгеньевич",
            "id_10": "Анатольевич"
        }
    }`,
    maleProfessionJson: `{
    "count": 10,
    "list": {
            "id_1": "Водитель",
            "id_2": "Строитель",
            "id_3": "Повар",
            "id_4": "Программист",
            "id_5": "Учитель",
            "id_6": "Юрист",
            "id_7": "Машенист",
            "id_8": "Врач",
            "id_9": "Флорист",
            "id_10": "Сварщик"

        }
    }`,


    surnameFemaleJson: `{  
        "count": 16,
        "list": {
            "id_1": "Иванова",
            "id_2": "Смирнова",
            "id_3": "Кузнецова",
            "id_4": "Васильева",
            "id_5": "Петрова",
            "id_6": "Михайлова",
            "id_7": "Новикова",
            "id_8": "Федорова",
            "id_9": "Кравцова",
            "id_10": "Николаева",
            "id_11": "Семёнова",
            "id_12": "Славина",
            "id_13": "Степанова",
            "id_14": "Павлова",
            "id_15": "Александрова",
            "id_16": "Морозова"
        }
    }`,

    firstNameFemaleJson: `{
        "count": 10,
        "list": { 
            "id_1": "Александра",
            "id_2": "Мария",
            "id_3": "Виктория",
            "id_4": "Олеся",
            "id_5": "Алина",
            "id_6": "Татьяна",
            "id_7": "Ульяна",
            "id_8": "Елизавета",
            "id_9": "Софья",
            "id_10": "Екатерина"
        }
    }`,

     firstPatronymicFemaleJson: `{
        "count": 10,
        "list": { 
            "id_1": "Александровна",
            "id_2": "Степановна",
            "id_3": "Витальевна",
            "id_4": "Николаевна",
            "id_5": "Дмитриевна",
            "id_6": "Юрьевна",
            "id_7": "Алексеевна",
            "id_8": "Ивановна",
            "id_9": "Евгеньевна",
            "id_10": "Анатольевна"
        }
    }`,

     femaleProfessionJson: `{
    "count": 10,
    "list": {
            "id_1": "Медсестра",
            "id_2": "Парикмахер",
            "id_3": "Повар",
            "id_4": "Модель",
            "id_5": "Учительница",
            "id_6": "Юрист",
            "id_7": "Машенистка",
            "id_8": "Врач",
            "id_9": "Флорист",
            "id_10": "Дизайнер"

        }
            
    }`,


    GENDER_MALE: 'Мужчина',
    GENDER_FEMALE: 'Женщина',

  randomIntNumber: function(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
},


    randomValue: function(json) {
        const obj = JSON.parse(json);
        const prop = `id_${this.randomIntNumber(obj.count, 1)}`;  
        return obj.list[prop];
    },

  randomGender: function() {
    return this.randomIntNumber(0, 1) > 0.5 ? this.GENDER_MALE : this.GENDER_FEMALE;
},

    randomFirstName: function() {
        return this.person.gender === this.GENDER_MALE
         ? this.randomValue(this.firstNameMaleJson)
         : this.randomValue(this.firstNameFemaleJson);

    },


     randomSurname: function() {
        return this.person.gender === this.GENDER_MALE
        ? this.randomValue(this.surnameJson)
        : this.randomValue(this.surnameFemaleJson);

    },

    randomPatronymic: function() {
       return this.person.gender === this.GENDER_MALE
       ? this.randomValue(this.firstPatronymicMaleJson)
       : this.randomValue(this.firstPatronymicFemaleJson);
    },

  
    randomProfession: function() {
     return this.person.gender === this.GENDER_MALE
     ? this.randomValue(this.maleProfessionJson)
     : this.randomValue(this.femaleProfessionJson);
    },

    randomBirthDate: function() {
        const year = this.randomIntNumber(1950, 2005);
        const month = this.randomIntNumber(1, 12);
        const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня','июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
        let maxDay;
        if (month === 2) {
            maxDay = 28;
        } else if (month === 4 || month === 6 || month === 9 || month === 11) {
            maxDay = 30;
        } else {
            maxDay = 31;
        }
        const day = this.randomIntNumber(1, maxDay);
        return `${day} ${months[month - 1]} ${year} года`;
    },


    getPerson: function () {
        this.person = {};
        this.person.gender = this.randomGender();
        this.person.firstName = this.randomFirstName();
        this.person.surname = this.randomSurname();
        this.person.patronymic = this.randomPatronymic();
        this.person.profession = this.randomProfession();
        this.person.birthDate = this.randomBirthDate();  
        return this.person;
    }
}
