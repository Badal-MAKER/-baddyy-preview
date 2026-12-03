export const clinicContent = {
  iva: {
    name: 'IVA CLINIC',
    heading: ['Time for your health', 'Время для вашего здоровья'],
    intro: ['Choose a doctor and a time that works for you.', 'Выберите врача и удобное время приёма.'],
    description: ['Private practice with a portrait-led home page and an appointment request widget.', 'Частная клиника с портретом врача, выбором времени и ценами на первом экране.'],
    colors: {background:'#FAF8F2',surface:'#DCE5D8',text:'#172D22',muted:'#47564C',primary:'#263E32',secondary:'#F2ECE0',accent:'#263E32'},
    doctors: [
      ['anna-lebedeva','Anna Lebedeva','Анна Лебедева','Primary care physician · 12 years in practice','Терапевт · 12 лет практики','general-practice'],
      ['elena-morozova','Elena Morozova','Елена Морозова','Dentist','Стоматолог','dentistry'],
      ['maria-sokolova','Maria Sokolova','Мария Соколова','Dermatologist','Дерматолог','dermatology'],
    ],
    services: [
      ['general-practice','Primary consultation','Первичный приём','Initial appointment with a primary care physician.','Первичный приём у терапевта.','from ₽3,500','от 3 500 ₽'],
      ['dentistry','Dentistry','Стоматология','Consultation and an individual care plan.','Консультация и обсуждение плана лечения.','from ₽2,800','от 2 800 ₽'],
      ['dermatology','Dermatology','Дерматология','A consultation about your skin concerns.','Приём по вопросам здоровья кожи.','from ₽4,200','от 4 200 ₽'],
    ],
    locations: [['central','Central clinic','Клиника в центре','Reception and consultations.','Регистратура и консультационные кабинеты.']],
    topics: [],
  },
  meridian: {
    name: 'MERIDIAN HEALTH',
    heading: ['Find the care you need', 'Найдите нужную помощь'],
    intro: ['Search by doctor, service or symptom.', 'Ищите по врачу, услуге или симптому.'],
    description: ['Multispecialty clinic with a unified search, service directory and locations.', 'Многопрофильный центр с единым поиском, справочником и каталогом филиалов.'],
    colors: {background:'#FFFFFF',surface:'#EFF3F8',text:'#071A32',muted:'#4E6079',primary:'#0B2854',secondary:'#0B2854',accent:'#D9F36C'},
    doctors: [
      ['elena-volkova','Elena Volkova','Елена Волкова','Cardiologist','Кардиолог','cardiology'],
      ['dmitry-orlov','Dmitry Orlov','Дмитрий Орлов','Neurologist','Невролог','neurology'],
      ['nina-andreeva','Nina Andreeva','Нина Андреева','Diagnostic imaging specialist','Врач лучевой диагностики','imaging'],
    ],
    services: [
      ['cardiology','Cardiology consultation','Консультация кардиолога','Explore the department and check who sees patients.','Узнайте о направлении и посмотрите, какие врачи принимают.'],
      ['neurology','Neurology consultation','Консультация невролога','See neurology specialists and request a visit.','Посмотрите специалистов и отправьте запрос на приём.'],
      ['imaging','Diagnostic imaging','Лучевая диагностика','Check what services are available at each location.','Уточните доступные исследования в филиалах.'],
    ],
    locations: [
      ['central','Central clinic','Центральная клиника','Consultations and diagnostics.','Консультации и диагностика.'],
      ['north','Northern clinic','Северный филиал','Specialist consultations.','Приём профильных специалистов.'],
      ['diagnostic','Diagnostic centre','Диагностический центр','Outpatient diagnostic services.','Амбулаторная диагностика.'],
    ],
    topics: [
      ['palpitations','Heart palpitations','Учащённое сердцебиение','Patient directory entry for questions about heart rhythm.','Раздел справочника для вопросов о сердечном ритме.','cardiology'],
      ['headache','Headache','Головная боль','Patient directory entry for questions about recurring headaches.','Раздел справочника для вопросов о повторяющейся головной боли.','neurology'],
    ],
  },
};
