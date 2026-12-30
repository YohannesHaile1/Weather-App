// City suggestions for the search box, largest cities first.
// Data: GeoNames (https://www.geonames.org), CC BY 4.0. Places with 15,000+ people.
// cityRegions holds [region, country] pairs.
const cityRegions = [["Shanghai","China"],["Chongqing","China"],["Sichuan","China"],["Beijing","China"],["Guangdong","China"],["Kinshasa","Democratic Republic of the Congo"],["Istanbul","Turkey"],["Lagos","Nigeria"],["Ho Chi Minh City (HCMC)","Vietnam"],["Tianjin","China"],["Hubei","China"],["Punjab","Pakistan"],["Shaanxi","China"],["Maharashtra","India"],["São Paulo","Brazil"],["Mexico City","Mexico"],["Zhejiang","China"],["Sindh","Pakistan"],["Delhi","India"],["Moscow","Russia"],["Dhaka Division","Bangladesh"],["Seoul","South Korea"],["Heilongjiang","China"],["Tokyo","Japan"],["Cairo","Egypt"],["Anhui","China"],["Gauteng","South Africa"],["Shandong","China"],["Jiangsu","China"],["Liaoning","China"],["England","United Kingdom"],["New York","United States of America"],["Jakarta","Indonesia"],["Karnataka","India"],["Hanoi","Vietnam"],["Taiwan","Taiwan"],["Lima Province","Peru"],["Bogota D.C.","Colombia"],["","Hong Kong"],["Baghdad","Iraq"],["Ningxia","China"],["Tehran","Iran"],["Telangana","India"],["Rio de Janeiro","Brazil"],["Henan","China"],["Gujarat","India"],["Abidjan Autonomous District","Ivory Coast"],["Guangxi","China"],["Yunnan","China"],["Hebei","China"],["Jilin","China"],["New South Wales","Australia"],["","Singapore"],["Victoria","Australia"],["Dar es Salaam Region","Tanzania"],["St. Petersburg","Russia"],["Shanxi","China"],["Alexandria","Egypt"],["Bangkok","Thailand"],["Kano State","Nigeria"],["Santiago Metropolitan","Chile"],["Western Cape","South Africa"],["Khyber Pakhtunkhwa","Pakistan"],["Mecca Region","Saudi Arabia"],["Tamil Nadu","India"],["West Bengal","India"],["Fujian","China"],["Guizhou","China"],["Yangon","Myanmar"],["Kabul","Afghanistan"],["Nairobi County","Kenya"],["Giza","Egypt"],["Gansu","China"],["Bamako","Mali"],["Riyadh Region","Saudi Arabia"],["Xinjiang","China"],["Taipei","Taiwan"],["Chittagong","Bangladesh"],["Addis Ababa","Ethiopia"],["California","United States of America"],["Dubai","United Arab Emirates"],["Kanagawa","Japan"],["Casablanca-Settat","Morocco"],["Oyo State","Nigeria"],["Ankara","Turkey"],["Inner Mongolia","China"],["State of Berlin","Germany"],["KwaZulu-Natal","South Africa"],["Busan","South Korea"],["Madrid","Spain"],["Pyongyang","North Korea"],["Bursa Province","Turkey"],["Hunan","China"],["National Capital Region","Philippines"],["Rajasthan","India"],["East Java","Indonesia"],["Incheon","South Korea"],["Hainan","China"],["Distrito Federal","Venezuela"],["Kyiv City","Ukraine"],["İzmir Province","Turkey"],["Buenos Aires F.D.","Argentina"],["Uttar Pradesh","India"],["Ontario","Canada"],["Pichincha","Ecuador"],["Queensland","Australia"],["Luanda","Angola"],["Osaka","Japan"],["Takao","Taiwan"],["Guayas","Ecuador"],["Minas Gerais","Brazil"],["Bahia","Brazil"],["FCT","Nigeria"],["Illinois","United States of America"],["West Java","Indonesia"],["Dakar","Senegal"],["Hai Phong","Vietnam"],["Banaadir","Somalia"],["Ashanti","Ghana"],["North Sumatra","Indonesia"],["Qinghai","China"],["Centre","Burkina Faso"],["Ceará","Brazil"],["Valle del Cauca Department","Colombia"],["Western Australia","Australia"],["Daegu","South Korea"],["Algiers","Algeria"],["Jiangxi","China"],["Baki","Azerbaijan"],["Aichi","Japan"],["Lazio","Italy"],["Texas","United States of America"],["Razavi Khorasan","Iran"],["Gaziantep","Turkey"],["Haut-Katanga","Democratic Republic of the Congo"],["Amazonas","Brazil"],["Lusaka Province","Zambia"],["Federal District","Brazil"],["Nacional","Dominican Republic"],["Maritime","Togo"],["Havana","Cuba"],["Île-de-France","France"],["Rivers State","Nigeria"],["Cordoba","Argentina"],["East Kasai","Democratic Republic of the Congo"],["Aleppo","Syria"],["La Paz Department","Bolivia"],["Antioquia","Colombia"],["Madhya Pradesh","India"],["Brazzaville","Republic of the Congo"],["Tashkent","Uzbekistan"],["Almaty","Kazakhstan"],["Khartoum","Sudan"],["Hamburg","Germany"],["Hokkaido","Japan"],["Greater Accra","Ghana"],["Paraná","Brazil"],["Amanat Alasimah","Yemen"],["Conakry","Guinea"],["Banten","Indonesia"],["Baja California","Mexico"],["Beirut","Lebanon"],["Bucharest","Romania"],["Kakamega County","Kenya"],["Kaduna State","Nigeria"],["Davao Region","Philippines"],["Diyarbakır Province","Turkey"],["Santa Cruz Department","Bolivia"],["Adana","Turkey"],["Abu Dhabi","United Arab Emirates"],["South Sumatra","Indonesia"],["Sharjah","United Arab Emirates"],["Edo State","Nigeria"],["Quebec","Canada"],["Zulia","Venezuela"],["Minsk City","Belarus"],["Budapest","Hungary"],["Andhra Pradesh","India"],["Mazovia","Poland"],["Central Java","Indonesia"],["Puebla","Mexico"],["Vienna","Austria"],["Catalonia","Spain"],["Bihar","India"],["Nineveh","Iraq"],["Central Region","Uganda"],["Rabat-Salé-Kénitra","Morocco"],["Pernambuco","Brazil"],["Arizona","United States of America"],["México","Mexico"],["Carabobo","Venezuela"],["Punjab","India"],["Novosibirsk Oblast","Russia"],["Erbil","Iraq"],["Fukuoka","Japan"],["Tshopo","Democratic Republic of the Congo"],["Querétaro","Mexico"],["Guanajuato","Mexico"],["Pennsylvania","United States of America"],["Phnom Penh","Cambodia"],["Damascus Governorate","Syria"],["Balochistan","Pakistan"],["Anambra","Nigeria"],["Auckland","New Zealand"],["Isfahan","Iran"],["Astana","Kazakhstan"],["Harare","Zimbabwe"],["Montserrado County","Liberia"],["Goiás","Brazil"],["Hyōgo","Japan"],["Stockholm","Sweden"],["Chihuahua","Mexico"],["Can Tho City","Vietnam"],["Bavaria","Germany"],["Khulna Division","Bangladesh"],["Pará","Brazil"],["Sverdlovsk Oblast","Russia"],["Rio Grande do Sul","Brazil"],["Asuncion","Paraguay"],["Jalisco","Mexico"],["South Sulawesi","Indonesia"],["South Australia","Australia"],["Kyoto","Japan"],["Kuala Lumpur","Malaysia"],["Kayseri","Turkey"],["Alborz Province","Iran"],["Bagmati Province","Nepal"],["Daejeon","South Korea"],["Konya","Turkey"],["Jammu and Kashmir","India"],["East Azerbaijan","Iran"],["Kharkiv","Ukraine"],["Haryana","India"],["Gwangju","South Korea"],["Thừa Thiên Huế Province","Vietnam"],["Lombardy","Italy"],["N’Djaména","Chad"],["Analamanga","Madagascar"],["Jharkhand","India"],["Littoral","Cameroon"],["Antalya","Turkey"],["Tbilisi","Georgia"],["Basra","Iraq"],["Saitama","Japan"],["Niamey","Niger"],["Alberta","Canada"],["Tripoli","Libya"],["Medina Region","Saudi Arabia"],["Centre","Cameroon"],["Riau","Indonesia"],["Da Nang City","Vietnam"],["Amman","Jordan"],["Autonomous Region in Muslim Mindanao","Philippines"],["Central Serbia","Serbia"],["Dong Nai","Vietnam"],["Kasai-Central","Democratic Republic of the Congo"],["Montevideo Department","Uruguay"],["Nizhny Novgorod Oblast","Russia"],["Maputo City","Mozambique"],["Eastern Province","Saudi Arabia"],["Fars","Iran"],["Tatarstan Republic","Russia"],["Lara","Venezuela"],["Qalyubia","Egypt"],["Ouest","Haiti"],["Gyeonggi-do","South Korea"],["Callao","Peru"],["Odisha","India"],["Karbala","Iraq"],["Mombasa County","Kenya"],["Mandalay Region","Myanmar"],["Atlántico","Colombia"],["Chelyabinsk","Russia"],["Yucatán","Mexico"],["Hiroshima","Japan"],["Santiago Province","Dominican Republic"],["Shymkent","Kazakhstan"],["Maputo Province","Mozambique"],["Arequipa","Peru"],["Fes-Meknes","Morocco"],["","Mauritania"],["Omsk Oblast","Russia"],["Prague","Czechia"],["Samara Oblast","Russia"],["Abia State","Nigeria"],["Capital Region","Denmark"],["Sofia-Capital","Bulgaria"],["Yerevan","Armenia"],["Nuevo León","Mexico"],["Kigali","Rwanda"],["Rostov","Russia"],["Soccsksargen","Philippines"],["Diourbel Region","Senegal"],["Bashkortostan Republic","Russia"],["Central Region","Malawi"],["Borno State","Nigeria"],["Mwanza","Tanzania"],["Ulsan","South Korea"],["Miyagi","Japan"],["Krasnoyarsk Krai","Russia"],["Lampung","Indonesia"],["Oslo","Norway"],["Kwara State","Nigeria"],["Aden","Yemen"],["La Libertad","Peru"],["Eastern Cape","South Africa"],["Voronezh Oblast","Russia"],["Sokoto","Nigeria"],["Plateau State","Nigeria"],["Tanger-Tetouan-Al Hoceima","Morocco"],["Pointe-Noire","Republic of the Congo"],["Alagoas","Brazil"],["Rangpur Division","Bangladesh"],["Kirkuk","Iraq"],["Ashgabat","Turkmenistan"],["Chhattisgarh","India"],["Gyeongsangnam-do","South Korea"],["North Rhine-Westphalia","Germany"],["Leinster","Ireland"],["Brussels Capital","Belgium"],["Zamboanga Peninsula","Philippines"],["Volgograd Oblast","Russia"],["Florida","United States of America"],["Marrakesh-Safi","Morocco"],["Guatemala","Guatemala"],["Lviv","Ukraine"],["Perm Krai","Russia"],["Chiba","Japan"],["Bolívar","Venezuela"],["Dnipropetrovsk","Ukraine"],["Managua Department","Nicaragua"],["Jerusalem","Israel"],["Chandigarh","India"],["Central Visayas","Philippines"],["Assam","India"],["Central and Western","Hong Kong"],["Enugu State","Nigeria"],["Santa Fe","Argentina"],["West Sumatra","Indonesia"],["Ta‘izz","Yemen"],["Kingston","Jamaica"],["Nay Pyi Taw","Myanmar"],["Eskişehir","Turkey"],["Maranhão","Brazil"],["Bolívar","Colombia"],["Calabarzon","Philippines"],["Ohio","United States of America"],["North Carolina","United States of America"],["Delta","Nigeria"],["Campania","Italy"],["Odesa","Ukraine"],["Mato Grosso do Sul","Brazil"],["Hauts-Bassins","Burkina Faso"],["Southern Region","Malawi"],["Donetsk","Ukraine"],["Qom Province","Iran"],["Bishkek","Kyrgyzstan"],["Krasnodar Krai","Russia"],["Rio Grande do Norte","Brazil"],["Quintana Roo","Mexico"],["Indiana","United States of America"],["Sulaymaniyah","Iraq"],["Provence-Alpes-Côte d'Azur","France"],["Piauí","Brazil"],["South Holland","The Netherlands"],["Tibet","China"],["East Kalimantan","Indonesia"],["Johor","Malaysia"],["North Chungcheong","South Korea"],["Kerala","India"],["Francisco Morazán Department","Honduras"],["Thanh Hóa Province","Vietnam"],["Piedmont","Italy"],["Estuaire","Gabon"],["Saratov Oblast","Russia"],["Ulaanbaatar","Mongolia"],["Takeo","Cambodia"],["Cochabamba","Bolivia"],["Khuzestan","Iran"],["Vientiane Prefecture","Laos"],["Selangor","Malaysia"],["Vallée du Bandama District","Ivory Coast"],["Valencia","Spain"],["Paraíba","Brazil"],["South Kivu","Democratic Republic of the Congo"],["Lesser Poland","Poland"],["Anzoátegui","Venezuela"],["Bangui","Central African Republic"],["Sonora","Mexico"],["Sinaloa","Mexico"],["Oran","Algeria"],["Western Area","Sierra Leone"],["Cortés Department","Honduras"],["Niigata","Japan"],["Muscat","Oman"],["Zarqa","Jordan"],["Shizuoka","Japan"],["Lualaba","Democratic Republic of the Congo"],["Nghệ An Province","Vietnam"],["Washington","United States of America"],["Port Said","Egypt"],["Norte de Santander Department","Colombia"],["Homs","Syria"],["Ibb Governorate","Yemen"],["Nampula","Mozambique"],["Bujumbura Mairie","Burundi"],["Tyumen Oblast","Russia"],["Erzurum","Turkey"],["Dodoma","Tanzania"],["Rajshahi Division","Bangladesh"],["Perak","Malaysia"],["Banghazi","Libya"],["Malatya","Turkey"],["Manitoba","Canada"],["Andijan Region","Uzbekistan"],["Al-Qassim Region","Saudi Arabia"],["Michoacán","Mexico"],["Riga","Latvia"],["North Holland","The Netherlands"],["Northern Mindanao","Philippines"],["Kumamoto","Japan"],["Coahuila","Mexico"],["Ogun State","Nigeria"],["Al Hudaydah","Yemen"],["Ondo State","Nigeria"],["Colorado","United States of America"],["Azad Kashmir","Pakistan"],["Okayama","Japan"],["San Luis Potosí","Mexico"],["Aguascalientes","Mexico"],["Namangan","Uzbekistan"],["Zaporizhzhia","Ukraine"],["Zanzibar Urban/West","Tanzania"],["Latakia","Syria"],["Santo Domingo Province","Dominican Republic"],["Suez","Egypt"],["Souss-Massa","Morocco"],["Federation of B&H","Bosnia and Herzegovina"],["Bauchi","Nigeria"],["Tunis Governorate","Tunisia"],["District of Columbia","United States of America"],["Tennessee","United States of America"],["Sofala","Mozambique"],["Aragon","Spain"],["Andalusia","Spain"],["West Kalimantan","Indonesia"],["Oklahoma","United States of America"],["Dushanbe","Tajikistan"],["Littoral","Benin"],["Lower Silesia","Poland"],["Bali","Indonesia"],["Katsina State","Nigeria"],["Tabuk Region","Saudi Arabia"],["Copperbelt","Zambia"],["Bulawayo","Zimbabwe"],["Sergipe","Brazil"],["Santa Catarina","Brazil"],["Attica","Greece"],["Zagreb","Croatia"],["British Columbia","Canada"],["Uusimaa","Finland"],["Chungcheongnam-do","South Korea"],["Guerrero","Mexico"],["South Kalimantan","Indonesia"],["Puducherry","India"],["Cundinamarca","Colombia"],["Massachusetts","United States of America"],["Oregon","United States of America"],["Bengo","Angola"],["Hesse","Germany"],["","Macao"],["Sicily","Italy"],["Udmurtiya Republic","Russia"],["Western Province","Sri Lanka"],["Monagas","Venezuela"],["Michigan","United States of America"],["Osun State","Nigeria"],["Nevada","United States of America"],["Łódź Voivodeship","Poland"],["Jeollabuk-do","South Korea"],["Al Aḩmadī","Kuwait"],["Azuay","Ecuador"],["Chișinău Municipality","Moldova"],["Jambi","Indonesia"],["Kasai","Democratic Republic of the Congo"],["Altai Krai","Russia"],["Piura","Peru"],["Ulyanovsk","Russia"],["Djibouti","Djibouti"],["Scotland","United Kingdom"],["Kentucky","United States of America"],["Irkutsk Oblast","Russia"],["Dakahlia","Egypt"],["Kermanshah Province","Iran"],["Khabarovsk","Russia"],["Mato Grosso","Brazil"],["Arusha","Tanzania"],["Baden-Wurttemberg","Germany"],["Lambayeque","Peru"],["Yaroslavl Oblast","Russia"],["Västra Götaland","Sweden"],["Ha'il Region","Saudi Arabia"],["Primorye","Russia"],["Chiapas","Mexico"],["Islamabad","Pakistan"],["Huíla","Angola"],["Gandaki Pradesh","Nepal"],["Awdal","Somalia"],["Dagestan","Russia"],["Huambo","Angola"],["Samarqand Region","Uzbekistan"],["Kagoshima","Japan"],["Muhafazat Hadramaout","Yemen"],["Gilan Province","Iran"],["Buenos Aires","Argentina"],["Gharbia","Egypt"],["Tamaulipas","Mexico"],["Maryland","United States of America"],["Santander Department","Colombia"],["Liguria","Italy"],["Melaka","Malaysia"],["Khanh Hoa","Vietnam"],["Kerman","Iran"],["West Azerbaijan","Iran"],["Herat","Afghanistan"],["Tomsk Oblast","Russia"],["Nakuru County","Kenya"],["Irbid","Jordan"],["Kelantan","Malaysia"],["Southern Darfur","Sudan"],["Saxony","Germany"],["Orenburg Oblast","Russia"],["New Mexico","United States of America"],["Maekel","Eritrea"],["Wisconsin","United States of America"],["Gombe State","Nigeria"],["South Hamgyong","North Korea"],["Kuzbass","Russia"],["Dhi Qar","Iraq"],["Free State","South Africa"],["Santiago de Cuba Province","Cuba"],["Benguela","Angola"],["Sistan and Baluchestan","Iran"],["Cabinda","Angola"],["Pristina","Kosovo"],["Bayelsa State","Nigeria"],["Rondônia","Brazil"],["Tucuman","Argentina"],["Pahang","Malaysia"],["Sevastopol City","Ukraine"],["Bremen","Germany"],["Imo State","Nigeria"],["Kedah","Malaysia"],["Vilnius","Lithuania"],["Mbeya","Tanzania"],["Cross River State","Nigeria"],["Oriental","Morocco"],["Ryazan Oblast","Russia"],["Mersin","Turkey"],["Greater Poland","Poland"],["Astrakhan Oblast","Russia"],["Raqqa","Syria"],["Tolima Department","Colombia"],["Flanders","Belgium"],["Asyut","Egypt"],["Hamadan Province","Iran"],["San Salvador Department","El Salvador"],["Van","Turkey"],["Penza Oblast","Russia"],["Balkh","Afghanistan"],["Kandahar","Afghanistan"],["Uttarakhand","India"],["Auvergne-Rhône-Alpes","France"],["Salta","Argentina"],["Espírito Santo","Brazil"],["Gia Lai","Vietnam"],["Faiyum","Egypt"],["Tochigi","Japan"],["Durango","Mexico"],["Lisbon","Portugal"],["Lower Saxony","Germany"],["Amapá","Brazil"],["Occitanie","France"],["Ehime","Japan"],["Georgia","United States of America"],["Lipetsk Oblast","Russia"],["Kwilu","Democratic Republic of the Congo"],["Tuen Mun","Hong Kong"],["Kirov Oblast","Russia"],["Najran Region","Saudi Arabia"],["Markazi","Iran"],["Homyel’ Voblasc’","Belarus"],["Aktobe","Kazakhstan"],["Sabah","Malaysia"],["Magdalena Department","Colombia"],["Karaganda","Kazakhstan"],["Sha Tin","Hong Kong"],["Chuvash Republic","Russia"],["Gyeongsangbuk-do","South Korea"],["Córdoba","Colombia"],["Kiambu County","Kenya"],["Cesar Department","Colombia"],["Ajman","United Arab Emirates"],["Red Sea","Sudan"],["Jeju-do","South Korea"],["Pomerania","Poland"],["Nebraska","United States of America"],["Central Luzon","Philippines"],["Somali","Ethiopia"],["Tula Oblast","Russia"],["Najaf","Iraq"],["Kogi State","Nigeria"],["Yazd Province","Iran"],["Woqooyi Galbeed","Somalia"],["Oita","Japan"],["Uasin Gishu County","Kenya"],["Missouri","United States of America"],["Kaliningrad Oblast","Russia"],["Grad Skopje","North Macedonia"],["East Nusa Tenggara","Indonesia"],["Western Visayas","Philippines"],["Murcia","Spain"],["Nova Scotia","Canada"],["Morogoro","Tanzania"],["Mykolaiv","Ukraine"],["Risaralda Department","Colombia"],["Ishikawa","Japan"],["Amhara","Ethiopia"],["Aragua","Venezuela"],["Northern","Ghana"],["Qena","Egypt"],["Hama","Syria"],["Adamawa","Nigeria"],["An Giang","Vietnam"],["North Sulawesi","Indonesia"],["Santo Domingo de los Tsáchilas","Ecuador"],["Tartus","Syria"],["Tigray","Ethiopia"],["Oromiya","Ethiopia"],["Junin","Peru"],["Babil","Iraq"],["Équateur","Democratic Republic of the Congo"],["Malanje","Angola"],["Nampo","North Korea"],["Virginia","United States of America"],["Shinyanga","Tanzania"],["Batman","Turkey"],["Central Equatoria","South Sudan"],["Bac Ninh","Vietnam"],["Şanlıurfa","Turkey"],["Kursk Oblast","Russia"],["Ninh Binh","Vietnam"],["Constantine","Algeria"],["Elazığ","Turkey"],["West Nusa Tenggara","Indonesia"],["Savanes District","Ivory Coast"],["Bissau","Guinea-Bissau"],["Mon","Myanmar"],["Balearic Islands","Spain"],["South Pyongan","North Korea"],["Akwa Ibom State","Nigeria"],["Ekiti State","Nigeria"],["Caldas Department","Colombia"],["Dak Lak","Vietnam"],["Stavropol Kray","Russia"],["Tel Aviv","Israel"],["Sham Shui Po District","Hong Kong"],["Sharqia","Egypt"],["Ismailia","Egypt"],["Cuzco Department","Peru"],["Veracruz","Mexico"],["Bryansk Oblast","Russia"],["Sumqayit","Azerbaijan"],["Terengganu","Malaysia"],["Bas-Congo","Democratic Republic of the Congo"],["Wong Tai Sin District","Hong Kong"],["Niger State","Nigeria"],["Bratislava Region","Slovakia"],["Al-Hasakah","Syria"],["Luxor","Egypt"],["Sidama Region","Ethiopia"],["Manica","Mozambique"],["Sassandra-Marahoue","Ivory Coast"],["North-West","Cameroon"],["Tver Oblast","Russia"],["Thai Nguyen","Vietnam"],["Roraima","Brazil"],["Acre","Brazil"],["Canterbury","New Zealand"],["Kagawa","Japan"],["Kowloon City","Hong Kong"],["Tirana","Albania"],["San Juan","Puerto Rico"],["Toyama","Japan"],["Zurich","Switzerland"],["Phu Tho","Vietnam"],["Sai Kung District","Hong Kong"],["Minnesota","United States of America"],["Papua","Indonesia"],["Ardabil Province","Iran"],["Gaza Strip","Palestinian Territory"],["Aswan","Egypt"],["Nagasaki","Japan"],["Panamá","Panama"],["Ivanovo Oblast","Russia"],["Sucre","Venezuela"],["South Moravian","Czechia"],["Sarawak","Malaysia"],["Gifu","Japan"],["Kassala","Sudan"],["Miyazaki","Japan"],["Antofagasta","Chile"],["Tripura","India"],["Ituri","Democratic Republic of the Congo"],["Hatay","Turkey"],["Kisumu County","Kenya"],["Luhansk","Ukraine"],["Bengkulu","Indonesia"],["Barinas","Venezuela"],["Kansas","United States of America"],["West Pomerania","Poland"],["Emilia-Romagna","Italy"],["Sejong-si","South Korea"],["Samsun","Turkey"],["Harjumaa","Estonia"],["Tanga","Tanzania"],["North Kordofan","Sudan"],["Lunda Sul","Angola"],["Nariño","Colombia"],["Bas-Sassandra District","Ivory Coast"],["Benue State","Nigeria"],["Central Sulawesi","Indonesia"],["Western","Ghana"],["Samut Prakan","Thailand"],["'Asir Region","Saudi Arabia"],["Tungurahua Province","Ecuador"],["Khomas Region","Namibia"],["Atlantique","Benin"],["Kahramanmaraş","Turkey"],["Canary Islands","Spain"],["Wellington Region","New Zealand"],["Iași County","Romania"],["Loreto","Peru"],["Utrecht","The Netherlands"],["Yogyakarta","Indonesia"],["Wakayama","Japan"],["North West","South Africa"],["Mpumalanga","South Africa"],["West","Cameroon"],["Gunma","Japan"],["Negeri Sembilan","Malaysia"],["Nagano","Japan"],["Wales","United Kingdom"],["Uşak","Turkey"],["Australian Capital Territory","Australia"],["Nara","Japan"],["Tuscany","Italy"],["Miranda","Venezuela"],["Al Qaḑārif","Sudan"],["Grodnenskaya","Belarus"],["Louisiana","United States of America"],["Skåne","Sweden"],["Maradi Region","Niger"],["Buryatiya Republic","Russia"],["Maseru District","Lesotho"],["Vitebsk","Belarus"],["Zhambyl","Kazakhstan"],["Zanjan","Iran"],["Huila Department","Colombia"],["Fukushima","Japan"],["Vladimir Oblast","Russia"],["Tete","Mozambique"],["Misratah","Libya"],["Bíe","Angola"],["Kyzylorda","Kazakhstan"],["Tabasco","Mexico"],["Mogilev","Belarus"],["Hormozgan","Iran"],["Ras Al Khaimah","United Arab Emirates"],["Southeast Sulawesi","Indonesia"],["Hawaii","United States of America"],["Zambezia Province","Mozambique"],["Arkhangelskaya","Russia"],["Sikasso","Mali"],["Kurdistan Province","Iran"],["Zabaykalskiy (Transbaikal) Kray","Russia"],["Ombella-M'Poko","Central African Republic"],["Sagaing Region","Myanmar"],["Northern Ireland","United Kingdom"],["Camagüey","Cuba"],["Basque Country","Spain"],["Maluku","Indonesia"],["Brest","Belarus"],["Corrientes","Argentina"],["Belgorod Oblast","Russia"],["Atsinanana","Madagascar"],["Shiga","Japan"],["White Nile","Sudan"],["Baladiyat ad Dawhah","Qatar"],["Dire Dawa","Ethiopia"],["Annaba","Algeria"],["Duhok","Iraq"],["Kaluga Oblast","Russia"],["Banjul","Gambia"],["Murmansk","Russia"],["Morelos","Mexico"],["Kaesong","North Korea"],["Vinnytsia","Ukraine"],["Crimea","Ukraine"],["Lublin","Poland"],["San José","Costa Rica"],["Valparaiso","Chile"],["Qazvin Province","Iran"],["Nayarit","Mexico"],["Gangwon-do","South Korea"],["Al Jazirah","Sudan"],["Karakalpakstan","Uzbekistan"],["Kochi","Japan"],["Blida","Algeria"],["Kwai Tsing District","Hong Kong"],["Gǝncǝ","Azerbaijan"],["Kujawsko-Pomorskie","Poland"],["Smolensk Oblast","Russia"],["West Kazakhstan","Kazakhstan"],["Lorestan Province","Iran"],["Plovdiv","Bulgaria"],["Kangwŏn-do","North Korea"],["Pavlodar Region","Kazakhstan"],["Aksaray","Turkey"],["Eastern Province","Zambia"],["North Hamgyong","North Korea"],["Ucayali","Peru"],["Pays de la Loire","France"],["Maysan","Iraq"],["Uíge","Angola"],["Osh Region","Kyrgyzstan"],["Manabí","Ecuador"],["Meta Department","Colombia"],["Holguín Province","Cuba"],["East Kazakhstan","Kazakhstan"],["Tsuen Wan","Hong Kong"],["Zinder Region","Niger"],["Mordoviya Republic","Russia"],["Al-Qadisiyah","Iraq"],["Varna","Bulgaria"],["Central Kalimantan","Indonesia"],["Beheira","Egypt"],["Cauca Department","Colombia"],["Geita","Tanzania"],["Constanța County","Romania"],["Central Macedonia","Greece"],["Thies","Senegal"],["Okinawa","Japan"],["Ancash","Peru"],["Apulia","Italy"],["Vologda Oblast","Russia"],["Wasit","Iraq"],["Far North","Cameroon"],["Denizli","Turkey"],["North Hwanghae","North Korea"],["Caraga","Philippines"],["Kurgan Oblast","Russia"],["Tabora","Tanzania"],["Akita","Japan"],["Tocantins","Brazil"],["North Ossetia–Alania","Russia"],["Nord-Ouest","Haiti"],["Damietta","Egypt"],["Misiones","Argentina"],["Mie","Japan"],["Quindío Department","Colombia"],["Rukwa","Tanzania"],["Oryol oblast","Russia"],["Styria","Austria"],["Alto Paraná Department","Paraguay"],["North-Western","Zambia"],["Castille and León","Spain"],["Khanty-Mansia","Russia"],["Northern Bahr al Ghazal","South Sudan"],["Mérida","Venezuela"],["Fergana","Uzbekistan"],["Kaolack","Senegal"],["Aomori","Japan"],["Chechnya","Russia"],["Podlasie","Poland"],["Vestland","Norway"],["Tambov Oblast","Russia"],["Galicia","Spain"],["Mizoram","India"],["Abai Region","Kazakhstan"],["Adıyaman Province","Turkey"],["Chaco","Argentina"],["Iwate","Japan"],["Atyrau Oblisi","Kazakhstan"],["Táchira","Venezuela"],["Alaska","United States of America"],["Batna","Algeria"],["Kaunas","Lithuania"],["El Oro","Ecuador"],["Central Province","Zambia"],["P'yŏngan-bukto","North Korea"],["Silesia","Poland"],["Sakarya","Turkey"],["Cluj County","Romania"],["Ruvuma","Tanzania"],["North Kivu","Democratic Republic of the Congo"],["Tacna","Peru"],["Yuen Long","Hong Kong"],["Haifa","Israel"],["Central Jutland","Denmark"],["National Capital","Papua New Guinea"],["Minya","Egypt"],["Chernihiv Oblast","Ukraine"],["Ica","Peru"],["New Jersey","United States of America"],["Kocaeli","Turkey"],["Niassa Province","Mozambique"],["Moravian-Silesian Region","Czechia"],["Sfax Governorate","Tunisia"],["Bukhara","Uzbekistan"],["Poltava","Ukraine"],["Karelia","Russia"],["Quang Ngai","Vietnam"],["Qashqadaryo","Uzbekistan"],["Sucre Department","Colombia"],["Kostroma Oblast","Russia"],["Manipur","India"],["Goh-Djiboua","Ivory Coast"],["Jeollanam-do","South Korea"],["Lacs District","Ivory Coast"],["Grand Est","France"],["Khmelnytskyi","Ukraine"],["Loja","Ecuador"],["Tai Po","Hong Kong"],["Sughd","Tajikistan"],["Moxico","Angola"],["Beni Suweif","Egypt"],["Guantánamo Province","Cuba"],["Cordillera","Philippines"],["Baladiyat ar Rayyan","Qatar"],["Limpopo","South Africa"],["Ljubljana","Slovenia"],["Nangarhar","Afghanistan"],["Deir ez-Zor","Syria"],["Asturias","Spain"],["Dong Thap","Vietnam"],["Ibaraki","Japan"],["Central District","Israel"],["Quảng Ninh","Vietnam"],["Cherkasy","Ukraine"],["Çorum","Turkey"],["Madhesh","Nepal"],["Mariy-El Republic","Russia"],["Aceh","Indonesia"],["Monufia","Egypt"],["Tokushima","Japan"],["Sohag","Egypt"],["Artibonite","Haiti"],["Hà Tĩnh Province","Vietnam"],["Saskatchewan","Canada"],["Djelfa","Algeria"],["Yamaguchi","Japan"],["Pwani","Tanzania"],["New Aquitaine","France"],["Eastern Darfur","Sudan"],["Ouémé","Benin"],["Chernivtsi","Ukraine"],["Chimborazo Province","Ecuador"],["Sivas","Turkey"],["North District","Hong Kong"],["Fukui","Japan"],["Zhytomyr Oblast","Ukraine"],["Simiyu","Tanzania"],["Vakinankaratra","Madagascar"],["Pirkanmaa","Finland"],["Boeny","Madagascar"],["Gilgit-Baltistan","Pakistan"],["Eastern Visayas","Philippines"],["Veneto","Italy"],["Lam Dong","Vietnam"],["Jujuy","Argentina"],["Hidalgo","Mexico"],["Sumy","Ukraine"],["Borgou","Benin"],["Haut-Uele","Democratic Republic of the Congo"],["Māzandarān","Iran"],["North Kalimantan","Indonesia"],["Eastern Province","Sierra Leone"],["Oaxaca","Mexico"],["Namibe","Angola"],["Tasmania","Australia"],["Nonthaburi","Thailand"],["Saint-Louis","Senegal"],["Brașov County","Romania"],["Porto","Portugal"],["Schleswig-Holstein","Germany"],["Northern Darfur","Sudan"],["Santiago del Estero","Argentina"],["Sétif","Algeria"],["Afyonkarahisar Province","Turkey"],["Cubango","Angola"],["Timiș County","Romania"],["Villa Clara Province","Cuba"],["Baja California Sur","Mexico"],["Sennar","Sudan"],["Northern Region","Malawi"],["Yamagata","Japan"],["Entre Rios","Argentina"],["San Miguel Department","El Salvador"],["Luanda Norte","Angola"],["Falcón","Venezuela"],["Gaborone","Botswana"],["Los Lagos Region","Chile"],["Puno","Peru"],["Zanzan District","Ivory Coast"],["Komi","Russia"],["Golestan","Iran"],["Groningen","The Netherlands"],["Koshi","Nepal"],["Trujillo","Venezuela"],["Bago Region","Myanmar"],["Saxony-Anhalt","Germany"],["Trabzon","Turkey"],["Manisa","Turkey"],["Rivne Oblast","Ukraine"],["Montagnes","Ivory Coast"],["Arica y Parinacota Region","Chile"],["Moscow Oblast","Russia"],["Kabardino-Balkariya Republic","Russia"],["Hauts-de-France","France"],["Kigoma","Tanzania"],["Adamaoua","Cameroon"],["Ivano-Frankivsk","Ukraine"],["Balıkesir","Turkey"],["Araucania","Chile"],["Ayeyarwady","Myanmar"],["Sylhet Division","Bangladesh"],["Podgorica","Montenegro"],["North Brabant","The Netherlands"],["Idaho","United States of America"],["Adjara","Georgia"],["Sakha","Russia"],["Demerara-Mahaica","Guyana"],["Lower Juba","Somalia"],["Maniema","Democratic Republic of the Congo"],["Dolj","Romania"],["El Paraíso Department","Honduras"],["Southern Province","Sierra Leone"],["Saga","Japan"],["Cabo Delgado Province","Mozambique"],["Singida","Tanzania"],["Neuquen","Argentina"],["Lebap","Turkmenistan"],["Lower Shabeelle","Somalia"],["North Lebanon","Lebanon"],["Ordu","Turkey"],["Apure","Venezuela"],["Southern District","Israel"],["Jazan Region","Saudi Arabia"],["New Providence","Bahamas"],["Central Department","Paraguay"],["Brittany","France"],["Riau Islands","Indonesia"],["Turkistan","Kazakhstan"],["Zamfara State","Nigeria"],["Penang","Malaysia"],["Nzérékoré Region","Guinea"],["Ca Mau","Vietnam"],["Bangka–Belitung Islands","Indonesia"],["Ternopil","Ukraine"],["Mymensingh Division","Bangladesh"],["Amur Oblast","Russia"],["South-West","Cameroon"],["Košice Region","Slovakia"],["Chuquisaca Department","Bolivia"],["Manicaland","Zimbabwe"],["Munster","Ireland"],["Paramaribo District","Suriname"],["Biobio","Chile"],["Anbar","Iraq"],["Rheinland-Pfalz","Germany"],["Novgorod Oblast","Russia"],["Mimaropa","Philippines"],["South Hwanghae","North Korea"],["Formosa","Argentina"],["Atlántida Department","Honduras"],["Kilimanjaro","Tanzania"],["Sousse Governorate","Tunisia"],["Zaire","Angola"],["Kankan Region","Guinea"],["Western Region","Uganda"],["Imbabura","Ecuador"],["Srpska","Bosnia and Herzegovina"],["Campeche","Mexico"],["Southwest Papua","Indonesia"],["Kirovohrad","Ukraine"],["Lomami","Democratic Republic of the Congo"],["Songwe","Tanzania"],["Chon Buri","Thailand"],["Thuringia","Germany"],["Esmeraldas","Ecuador"],["San Pedro de Macorís","Dominican Republic"],["Galați County","Romania"],["Trøndelag","Norway"],["Nueva Esparta","Venezuela"],["North Ostrobothnia","Finland"],["Volyn","Ukraine"],["Utah","United States of America"],["Vojvodina","Serbia"],["Tay Ninh","Vietnam"],["Alabama","United States of America"],["Ziguinchor","Senegal"],["Khatlon Province","Tajikistan"],["Upper Austria","Austria"],["Beni Mellal-Khenifra","Morocco"],["Iowa","United States of America"],["Los Ríos","Ecuador"],["Mureș County","Romania"],["O'Higgins Region","Chile"],["Central","Ghana"],["Alta Verapaz","Guatemala"],["North Maluku","Indonesia"],["Burgas","Bulgaria"],["Pskov Oblast","Russia"],["Sidi Bel Abbès","Algeria"],["Kostanay","Kazakhstan"],["Chagang","North Korea"],["Oruro","Bolivia"],["La Romana","Dominican Republic"],["Navarre","Spain"],["Kyiv Oblast","Ukraine"],["Red Sea","Egypt"],["Southwest Finland","Finland"],["Yaracuy","Venezuela"],["Kwanza Sul","Angola"],["Ségou","Mali"],["Cotopaxi","Ecuador"],["Gorontalo","Indonesia"],["Sudurpashchim Pradesh","Nepal"],["Biskra","Algeria"],["Friuli Venezia Giulia","Italy"],["Katavi","Tanzania"],["South Ethiopia Regional State","Ethiopia"],["Las Tunas Province","Cuba"],["Shimane","Japan"],["Bayamón","Puerto Rico"],["Upper Matsiatra","Madagascar"],["Osmaniye","Turkey"],["Arkansas","United States of America"],["Tekirdağ","Turkey"],["Iringa","Tanzania"],["Hajdú-Bihar","Hungary"],["Barisal Division","Bangladesh"],["Al Marqab","Libya"],["Geneva","Switzerland"],["Cajamarca Department","Peru"],["Dasoguz","Turkmenistan"],["North Kazakhstan","Kazakhstan"],["Nicosia","Cyprus"],["Haut-Lomami","Democratic Republic of the Congo"],["Wallonia","Belgium"],["Lạng Sơn Province","Vietnam"],["Az Zawiyah","Libya"],["Jigawa State","Nigeria"],["Bari","Somalia"],["Tarapacá","Chile"],["North Sinai","Egypt"],["Sakhalin Oblast","Russia"],["Al Daayen","Qatar"],["Subcarpathia","Poland"],["Mecklenburg-Vorpommern","Germany"],["Maule Region","Chile"],["Sud-Ubangi","Democratic Republic of the Congo"],["South Khorasan Province","Iran"],["Huánuco Department","Peru"],["","Western Sahara"],["Abşeron","Azerbaijan"],["Logone Occidental","Chad"],["Durrës County","Albania"],["Lumbini Province","Nepal"],["Kayes","Mali"],["Kafr el-Sheikh","Egypt"],["Tébessa","Algeria"],["Murang'A","Kenya"],["Kindia","Guinea"],["Kwale County","Kenya"],["Düzce","Turkey"],["Braga","Portugal"],["Yanggang-do","North Korea"],["Granma Province","Cuba"],["Świętokrzyskie","Poland"],["Waikato Region","New Zealand"],["North Khorasan","Iran"],["Songkhla","Thailand"],["Tashkent Region","Uzbekistan"],["Rhode Island","United States of America"],["Yamanashi","Japan"],["Tottori","Japan"],["Portuguesa","Venezuela"],["Central Ethiopia Regional State","Ethiopia"],["Shan State","Myanmar"],["La Guajira Department","Colombia"],["Plzeň Region","Czechia"],["Bicol Region","Philippines"],["Pinar del Río","Cuba"],["Kırıkkale","Turkey"],["Cienfuegos Province","Cuba"],["El Oued","Algeria"],["Mopti","Mali"],["Blue Nile","Sudan"],["Normandy","France"],["Kütahya","Turkey"],["Brandenburg","Germany"],["Bolu","Turkey"],["Lima region","Peru"],["Khakasiya Republic","Russia"],["Bihor County","Romania"],["Saarland","Germany"],["Mara","Tanzania"],["Skikda","Algeria"],["Surxondaryo Region","Uzbekistan"],["Calabria","Italy"],["Machakos County","Kenya"],["Kamchatka","Russia"],["South Denmark","Denmark"],["Quetzaltenango","Guatemala"],["Prahova","Romania"],["Edirne","Turkey"],["Rakhine","Myanmar"],["Northern Province","Zambia"],["Jizzakh Region","Uzbekistan"],["Tiaret","Algeria"],["La Rioja","Argentina"],["Atsimo-Andrefana","Madagascar"],["Chlef","Algeria"],["Southern Province","Zambia"],["Basel-City","Switzerland"],["Northern Region","Uganda"],["Gelderland","The Netherlands"],["Uppsala","Sweden"],["Santa Ana Department","El Salvador"],["Muharraq","Bahrain"],["Matruh","Egypt"],["Flevoland","The Netherlands"],["Béjaïa","Algeria"],["Karaman","Turkey"],["Diyala","Iraq"],["Salah ad Din","Iraq"],["Cantabria","Spain"],["Tlemcen","Algeria"],["Himachal Pradesh","India"],["Tanintharyi Region","Myanmar"],["Castille-La Mancha","Spain"],["Litoral","Equatorial Guinea"],["Kajiado County","Kenya"],["Boyacá","Colombia"],["Western Province","Rwanda"],["Isparta","Turkey"],["Klaipėda County","Lithuania"],["South Dakota","United States of America"],["Prizren","Kosovo"],["Ilocos","Philippines"],["Luapula Province","Zambia"],["Carolina","Puerto Rico"],["Zacatecas","Mexico"],["San Luis","Argentina"],["Ouargla","Algeria"],["Warmia-Masuria","Poland"],["Northern Province","Sri Lanka"],["Arad County","Romania"],["Guárico","Venezuela"],["Casanare Department","Colombia"],["Caquetá","Colombia"],["West Greece","Greece"],["Cagayan Valley","Philippines"],["Mary","Turkmenistan"],["Wan Chai","Hong Kong"],["Östergötland","Sweden"],["Bushehr","Iran"],["Béchar","Algeria"],["Semnan","Iran"],["Quang Tri","Vietnam"],["Hawalli","Kuwait"],["Ingushetiya Republic","Russia"],["Ogooué-Maritime","Gabon"],["South Governorate","Lebanon"],["Ad Dhahirah","Oman"],["Garissa County","Kenya"],["Dhofar","Oman"],["Aydın","Turkey"],["Western Darfur","Sudan"],["Mostaganem","Algeria"],["Trans Nzoia","Kenya"],["Kunduz","Afghanistan"],["Cuanza Norte","Angola"],["Coquimbo Region","Chile"],["Bay of Plenty","New Zealand"],["Tanganyika","Democratic Republic of the Congo"],["Csongrád","Hungary"],["Upper Nile","South Sudan"],["West Bank","Palestinian Territory"],["Vinh Long","Vietnam"],["Centre-Ouest","Burkina Faso"],["Dhamār","Yemen"],["Zakarpattia","Ukraine"],["Bourgogne-Franche-Comté","France"],["Ariana Governorate","Tunisia"],["Colima","Mexico"],["Jalapa","Guatemala"],["Tahoua Region","Niger"],["Tarija Department","Bolivia"],["Catamarca","Argentina"],["Bordj Bou Arréridj","Algeria"],["Midlands Province","Zimbabwe"],["Salzburg","Austria"],["Southern District","Hong Kong"],["Harari","Ethiopia"],["Transnistria","Moldova"],["Escuintla","Guatemala"],["Lampang","Thailand"],["Örebro","Sweden"],["Bioko Norte","Equatorial Guinea"],["Port Louis","Mauritius"],["Karnali Pradesh","Nepal"],["Reunion","Reunion"],["Brăila County","Romania"],["Mongala","Democratic Republic of the Congo"],["Borsod-Abaúj-Zemplén","Hungary"],["Al Jafarah","Libya"],["Gaza Province","Mozambique"],["San Cristóbal","Dominican Republic"],["Limassol","Cyprus"],["Mississippi","United States of America"],["Overijssel","The Netherlands"],["Souk Ahras","Algeria"],["Northern Province","Rwanda"],["Sơn La Province","Vietnam"],["Muthanna","Iraq"],["Rogaland","Norway"],["Eastern","Ghana"],["La Rioja","Spain"],["Balqa","Jordan"],["Erzincan","Turkey"],["Kırşehir","Turkey"],["Aqmola","Kazakhstan"],["Extremadura","Spain"],["Ñuble","Chile"],["Mardin","Turkey"],["Dili Municipality","Timor Leste"],["Split-Dalmatia","Croatia"],["Agadez","Niger"],["Sabha District","Libya"],["Sardinia","Italy"],["Tambacounda","Senegal"],["Central Finland","Finland"],["Northern Borders Region","Saudi Arabia"],["Boké Region","Guinea"],["Connecticut","United States of America"],["Mangystau","Kazakhstan"],["Manama","Bahrain"],["Thessaly","Greece"],["Matanzas Province","Cuba"],["Dakhlet Nouadhibou","Mauritania"],["Puerto Plata","Dominican Republic"],["Jutiapa","Guatemala"],["Medea","Algeria"],["Baranya","Hungary"],["Saint Catherine Parish","Jamaica"],["Xorazm Region","Uzbekistan"],["Kagera","Tanzania"],["León Department","Nicaragua"],["Navoiy Region","Uzbekistan"],["Canakkale","Turkey"],["Touggourt","Algeria"],["Meghalaya","India"],["North Denmark","Denmark"],["Ghardaia","Algeria"],["Central Papua","Indonesia"],["Saida","Algeria"],["South Carolina","United States of America"],["Northern Cape","South Africa"],["Ciego de Ávila Province","Cuba"],["Adygeya Republic","Russia"],["Centre-Val de Loire","France"],["Quiché","Guatemala"],["Al Butnan","Libya"],["Arges","Romania"],["Potosí Department","Bolivia"],["Ghazni","Afghanistan"],["Ilam Province","Iran"],["Chubut","Argentina"],["Coimbra","Portugal"],["Mtwara","Tanzania"],["Olancho Department","Honduras"],["Prachin Buri","Thailand"],["Ayacucho","Peru"],["Al Batinah North","Oman"],["Ouadaï","Chad"],["Northern Territory","Australia"],["Siem Reap","Cambodia"],["Mubārak al Kabīr","Kuwait"],["Vaud","Switzerland"],["Kairouan","Tunisia"],["Moyen-Chari","Chad"],["Bizerte Governorate","Tunisia"],["Lagunes District","Ivory Coast"],["East","Cameroon"],["Sud-Est","Haiti"],["Praia","Cabo Verde"],["Ponce","Puerto Rico"],["Crete","Greece"],["Diana","Madagascar"],["Bacău County","Romania"],["Nagaland","India"],["Imereti","Georgia"],["Nord","Haiti"],["Laghouat","Algeria"],["Sibiu County","Romania"],["Ebonyi State","Nigeria"],["Şırnak","Turkey"],["Minsk","Belarus"],["Northern","Bahrain"],["Los Ríos Region","Chile"],["Gao","Mali"],["M'Sila","Algeria"],["Haut-Ogooué","Gabon"],["Otago","New Zealand"],["Tyrol","Austria"],["West Papua","Indonesia"],["Surat Thani","Thailand"],["","Vietnam"],["Al Wahat","Libya"],["Jijel","Algeria"],["Comoé District","Ivory Coast"],["Volta","Ghana"],["Lao Cai","Vietnam"],["An Nuqat al Khams","Libya"],["Udon Thani","Thailand"],["San Juan","Argentina"],["Koulikoro","Mali"],["Västerbotten","Sweden"],["Masaya Department","Nicaragua"],["Mount Lebanon","Lebanon"],["Bay","Somalia"],["Tokat Province","Turkey"],["Al Jabal al Akhdar","Libya"],["Győr-Moson-Sopron","Hungary"],["Atacama","Chile"],["Chocó","Colombia"],["Guelmim-Oued Noun","Morocco"],["Chaharmahal and Bakhtiari","Iran"],["Mambéré","Central African Republic"],["Bingöl","Turkey"],["Idlib","Syria"],["Leiria","Portugal"],["Al Jawf Region","Saudi Arabia"],["Kvemo Kartli","Georgia"],["Västmanland","Sweden"],["Opole Voivodeship","Poland"],["Comayagua Department","Honduras"],["Yevlax City","Azerbaijan"],["Western Bahr al Ghazal","South Sudan"],["Chiang Mai","Thailand"],["Nasarawa State","Nigeria"],["Sancti Spíritus Province","Cuba"],["Magway","Myanmar"],["Inhambane Province","Mozambique"],["Nakhon Ratchasima","Thailand"],["Chinandega Department","Nicaragua"],["Prachuap Khiri Khan","Thailand"],["Amazonas","Venezuela"],["Yobe State","Nigeria"],["Sud","Haiti"],["Savannakhet Province","Laos"],["Giresun","Turkey"],["Kastamonu","Turkey"],["Ajloun","Jordan"],["North Savo","Finland"],["Karabük Province","Turkey"],["","Curacao"],["Bălţi","Moldova"],["Duarte Province","Dominican Republic"],["La Libertad Department","El Salvador"],["Nord","Burkina Faso"],["Ağrı","Turkey"],["Friesland","The Netherlands"],["Yoro Department","Honduras"],["La Altagracia Province","Dominican Republic"],["Relizane","Algeria"],["Jalal-Abad Region","Kyrgyzstan"],["Ubon Ratchathani","Thailand"],["Karachayevo-Cherkesiya Republic","Russia"],["Limburg","The Netherlands"],["Centre-Nord","Burkina Faso"],["Bern","Switzerland"],["Paijat-Hame","Finland"],["Stara Zagora","Bulgaria"],["Cunene","Angola"],["Ruse","Bulgaria"],["Niari","Republic of the Congo"],["Ben Arous Governorate","Tunisia"],["Trentino-Alto Adige","Italy"],["Cojedes","Venezuela"],["Umbria","Italy"],["Guelma","Algeria"],["Nabatieh","Lebanon"],["Al Batinah South","Oman"],["Galguduud","Somalia"],["Kilifi County","Kenya"],["Ratchaburi","Thailand"],["Rize Province","Turkey"],["Abruzzo","Italy"],["Battambang","Cambodia"],["Fujairah","United Arab Emirates"],["Capital Region","Iceland"],["Tuyen Quang","Vietnam"],["Hưng Yên Province","Vietnam"],["Pathum Thani","Thailand"],["North Dakota","United States of America"],["Lubusz","Poland"],["Setúbal","Portugal"],["Mendoza","Argentina"],["Nakhon Pathom","Thailand"],["Zou","Benin"],["Centrale","Togo"],["Taraba State","Nigeria"],["Szabolcs-Szatmár-Bereg","Hungary"],["Cascades Region","Burkina Faso"],["Region of Magallanes","Chile"],["Mashonaland West","Zimbabwe"],["Agder","Norway"],["Montana","United States of America"],["Republic of Tyva","Russia"],["South Papua","Indonesia"],["Zhetysu Region","Kazakhstan"],["Njombe","Tanzania"],["Oum el Bouaghi","Algeria"],["Faranah","Guinea"],["Islands","Hong Kong"],["Southern Governorate","Bahrain"],["Plaines Wilhems","Mauritius"],["Vlorë County","Albania"],["Amasya","Turkey"],["Mandera County","Kenya"],["Shirak","Armenia"],["Khenchela","Algeria"],["Khon Kaen","Thailand"],["Salto Department","Uruguay"],["Siirt","Turkey"],["Louga","Senegal"],["Parwan","Afghanistan"],["Jönköping","Sweden"],["Satu Mare County","Romania"],["Kisii County","Kenya"],["Our Lady of Carmo","Macao"],["Andaman and Nicobar","India"],["River Nile","Sudan"],["Colón Department","Honduras"],["Rif-dimashq","Syria"],["Central Province","Sri Lanka"],["Kilis","Turkey"],["Chiquimula","Guatemala"],["Western Province","Zambia"],["Eastern Region","Uganda"],["Manzini Region","Eswatini"],["Newfoundland and Labrador","Canada"],["New Hampshire","United States of America"],["Bender Municipality","Moldova"],["Gabès Governorate","Tunisia"],["Yamalo-Nenets","Russia"],["Bács-Kiskun","Hungary"],["Matagalpa Department","Nicaragua"],["Maramureş","Romania"],["Mascara","Algeria"],["Baghlan","Afghanistan"],["Eastern Province","Sri Lanka"],["Kebbi","Nigeria"],["West Kordofan","Sudan"],["Primorje-Gorski Kotar","Croatia"],["Labé Region","Guinea"],["Mitrovica","Kosovo"],["Kalmykiya Republic","Russia"],["Vargas","Venezuela"],["Rayong","Thailand"],["Surt","Libya"],["Nabeul Governorate","Tunisia"],["Mingacevir City","Azerbaijan"],["Buskerud","Norway"],["Madeira","Portugal"],["Ulytau Region","Kazakhstan"],["Tizi Ouzou","Algeria"],["Kara","Togo"],["Woroba","Ivory Coast"],["Totonicapán","Guatemala"],["Mambéré-Kadéï","Central African Republic"],["Kaafu Atoll","Maldives"],["Paktia","Afghanistan"],["Kolda","Senegal"],["Viseu","Portugal"],["Buzău County","Romania"],["City of Francistown","Botswana"],["Bouenza","Republic of the Congo"],["Liberec Region","Czechia"],["La Pampa","Argentina"],["Neamț County","Romania"],["Darnah","Libya"],["La Vega","Dominican Republic"],["Goa","India"],["Nakhon Si Thammarat","Thailand"],["Maldonado","Uruguay"],["Zonguldak Province","Turkey"],["Iğdır","Turkey"],["Fejér","Hungary"],["South","Cameroon"],["Elbasan County","Albania"],["Drâa-Tafilalet","Morocco"],["Izabal Department","Guatemala"],["Carinthia","Austria"],["Sikkim","India"],["Eastern Province","Rwanda"],["Chanthaburi","Thailand"],["Delta Amacuro","Venezuela"],["Olomouc Region","Czechia"],["Siauliai","Lithuania"],["Togdheer","Somalia"],["Beni Department","Bolivia"],["Banteay Meanchey","Cambodia"],["Thimphu District","Bhutan"],["Saint Michael","Barbados"],["Dadra and Nagar Haveli and Daman and Diu","India"],["Daraa","Syria"],["Orhon","Mongolia"],["Gambela","Ethiopia"],["Grand'Anse","Haiti"],["Western","Gambia"],["Nakhchivan","Azerbaijan"],["Chimaltenango","Guatemala"],["Tumbes","Peru"],["Kars Province","Turkey"],["Kohgiluyeh and Boyer-Ahmad","Iran"],["Centre-Est","Burkina Faso"],["Estelí Department","Nicaragua"],["Urban Municipality of Maribor","Slovenia"],["Khowst","Afghanistan"],["Bono","Ghana"],["Santa Cruz","Argentina"],["Shkodër County","Albania"],["Rio Negro","Argentina"],["Burdur","Turkey"],["Gafsa","Tunisia"],["Labuan","Malaysia"],["Lindi","Tanzania"],["Aqaba","Jordan"],["Donga","Benin"],["Gjakova","Kosovo"],["Mashonaland East Province","Zimbabwe"],["Yala","Thailand"],["South Bohemian Region","Czechia"],["Monastir Governorate","Tunisia"],["Vâlcea County","Romania"],["Southern Province","Sri Lanka"],["South Province","New Caledonia"],["San Marcos","Guatemala"],["Magadan Oblast","Russia"],["Muğla","Turkey"],["Central","Fiji"],["Balkan","Turkmenistan"],["Sankuru","Democratic Republic of the Congo"],["Tartu","Estonia"],["Upper West","Ghana"],["Muchinga","Zambia"],["Niğde Province","Turkey"],["Kırklareli","Turkey"],["Kachin State","Myanmar"],["Khammouane Province","Laos"],["Omran","Yemen"],["Hradec Králové Region","Czechia"],["Çankırı","Turkey"],["Retalhuleu","Guatemala"],["Manawatu-Wanganui","New Zealand"],["Sirdaryo Region","Uzbekistan"],["Ústí nad Labem Region","Czechia"],["Masvingo Province","Zimbabwe"],["Pleven","Bulgaria"],["Wajir County","Kenya"],["Taranaki Region","New Zealand"],["Botoșani County","Romania"],["Martinique","Martinique"],["The Marches","Italy"],["Leningradskaya Oblast'","Russia"],["Akershus","Norway"],["Granada Department","Nicaragua"],["Lənkəran","Azerbaijan"],["Medenine Governorate","Tunisia"],["Nippes","Haiti"],["Sava","Madagascar"],["Pardubice Region","Czechia"],["Al Bahah Region","Saudi Arabia"],["Hawke's Bay Region","New Zealand"],["Kweneng","Botswana"],["Yozgat","Turkey"],["Arecibo","Puerto Rico"],["Southern Kordofan","Sudan"],["Southern Province","Rwanda"],["Lerik District","Azerbaijan"],["Caguas","Puerto Rico"],["Al Farwaniyah","Kuwait"],["Carchi","Ecuador"],["Nitra Region","Slovakia"],["New Brunswick","Canada"],["Bong County","Liberia"],["Melilla","Spain"],["Connacht","Ireland"],["Panevėžys","Lithuania"],["Arauca Department","Colombia"],["El Bayadh","Algeria"],["North-West","Botswana"],["Al Marj","Libya"],["Northern Province","Sierra Leone"],["Madre de Dios","Peru"],["Mafraq","Jordan"],["Rivera Department","Uruguay"],["Điện Biên Province","Vietnam"],["Tlaxcala","Mexico"],["Tunceli","Turkey"],["Kasserine Governorate","Tunisia"],["Issyk-Kul","Kyrgyzstan"],["Suceava","Romania"],["Tombouctou","Mali"],["Bono East","Ghana"],["Darhan Uul","Mongolia"],["Østfold","Norway"],["Sliven","Bulgaria"],["Ceuta","Spain"],["Satakunta","Finland"],["New Valley","Egypt"],["Ouaka","Central African Republic"],["Turkana County","Kenya"],["Prešov Region","Slovakia"],["Chiriquí Province","Panama"],["Saint James Parish","Jamaica"],["Tandjilé","Chad"],["Muş","Turkey"],["Manouba","Tunisia"],["Pernik","Bulgaria"],["Madaba","Jordan"],["Nakhon Sawan","Thailand"],["Upper East","Ghana"],["Tamanrasset","Algeria"],["Bartın","Turkey"],["Lucerne","Switzerland"],["North","Cameroon"],["Paysandú Department","Uruguay"],["Guaynabo","Puerto Rico"],["Caraș-Severin County","Romania"],["Žilina Region","Slovakia"],["Aveiro","Portugal"],["Bas-Uele","Democratic Republic of the Congo"],["Plateaux","Togo"],["Ad Dakhiliyah","Oman"],["Aïn Defla","Algeria"],["Meru County","Kenya"],["Nyeri County","Kenya"],["Mehedinți County","Romania"],["Huehuetenango","Guatemala"],["Dosso Region","Niger"],["Phuket","Thailand"],["Kanchanaburi","Thailand"],["Mamou Region","Guinea"],["Bistrița-Năsăud County","Romania"],["Chiang Rai","Thailand"],["Isiolo County","Kenya"],["North Karelia","Finland"],["Bekaa","Lebanon"],["Daugavpils","Latvia"],["Lori","Armenia"],["Kymenlaakso","Finland"],["Vas County","Hungary"],["Colón","Panama"],["Warrap","South Sudan"],["Champasak Province","Laos"],["Norrbotten","Sweden"],["Hakkâri","Turkey"],["Northern District","Israel"],["Suchitepeque","Guatemala"],["Barahona Province","Dominican Republic"],["Panamá Oeste Province","Panama"],["Luxembourg","Luxembourg"],["Morobe Province","Papua New Guinea"],["Sakon Nakhon","Thailand"],["Hhohho Region","Eswatini"],["Faryab","Afghanistan"],["Choluteca Department","Honduras"],["Grand Bassa County","Liberia"],["Saint Gallen","Switzerland"],["County of Osijek-Baranja","Croatia"],["Nevşehir Province","Turkey"],["Kampong Chhnang","Cambodia"],["Trujillo Alto","Puerto Rico"],["Kavango East","Namibia"],["Amambay Department","Paraguay"],["Kumanovo","North Macedonia"],["Itapúa","Paraguay"],["Gävleborg","Sweden"],["Anseba","Eritrea"],["Grande Comore","Comoros"],["Salamat","Chad"],["Banská Bystrica Region","Slovakia"],["Bilecik","Turkey"],["Itasy","Madagascar"],["West Sulawesi","Indonesia"],["Nord-Ubangi","Democratic Republic of the Congo"],["Prilep","North Macedonia"],["Al Buraimi","Oman"],["Jewish Autonomous Oblast","Russia"],["Erongo Region","Namibia"],["Cao Bằng Province","Vietnam"],["Gorj County","Romania"],["Monseñor Nouel","Dominican Republic"],["Bitlis","Turkey"],["Est","Burkina Faso"],["Mayagüez","Puerto Rico"],["Preah Sihanouk","Cambodia"],["Gedo","Somalia"],["Zlín","Czechia"],["San Juan Province","Dominican Republic"],["Woleu-Ntem","Gabon"],["South Karelia","Finland"],["Samut Sakhon","Thailand"],["Laikipia","Kenya"],["Shumen","Bulgaria"],["Apurímac Department","Peru"],["Larnaka","Cyprus"],["Busia County","Kenya"],["Nana-Mambéré","Central African Republic"],["Migori County","Kenya"],["Pest County","Hungary"],["Chuy Region","Kyrgyzstan"],["Yalova","Turkey"],["Jász-Nagykun-Szolnok","Hungary"],["Kronoberg","Sweden"],["Anosy","Madagascar"],["Southeastern Governorate","Oman"],["Logone Oriental","Chad"],["Delaware","United States of America"],["Aïn Témouchent","Algeria"],["Mayo-Kebbi Ouest","Chad"],["Halland","Sweden"],["Faro","Portugal"],["Shirvan","Azerbaijan"],["Baikonur","Kazakhstan"],["Moquegua Department","Peru"],["Artemisa","Cuba"],["Ostrobothnia","Finland"],["Central Bohemia","Czechia"],["Bīnshangul Gumuz","Ethiopia"],["Canelones","Uruguay"],["Dobrich","Bulgaria"],["Sanaa Governorate","Yemen"],["Bitola","North Macedonia"],["Androy","Madagascar"],["Hunedoara County","Romania"],["São Vicente","Cabo Verde"],["Mayabeque","Cuba"],["Mai-Ndombe","Democratic Republic of the Congo"],["Drenthe","The Netherlands"],["Bouira","Algeria"],["Kanta-Häme","Finland"],["Shaki City","Azerbaijan"],["Adrar","Algeria"],["Bungoma County","Kenya"],["Vaslui County","Romania"],["Blagoevgrad","Bulgaria"],["Saraburi","Thailand"],["Xaçmaz","Azerbaijan"],["Ahal","Turkmenistan"],["Manyara","Tanzania"],["Chaguanas","Trinidad and Tobago"],["Liepaja","Latvia"],["Södermanland","Sweden"],["Zadar","Croatia"],["Dâmbovița County","Romania"],["Tataouine","Tunisia"],["Maine","United States of America"],["South Ostrobothnia","Finland"],["Trang","Thailand"],["Peravia","Dominican Republic"],["South West Ethiopia Peoples' Region","Ethiopia"],["Blekinge","Sweden"],["Vrancea","Romania"],["El Tarf","Algeria"],["Rason","North Korea"],["Tissemsilt","Algeria"],["Highland Papua","Indonesia"],["Kherson","Ukraine"],["Komárom-Esztergom","Hungary"],["Lapland","Finland"],["Tulcea County","Romania"],["Epirus","Greece"],["Abkhazia","Georgia"],["Narok County","Kenya"],["Bokeo","Laos"],["Baja Verapaz","Guatemala"],["Belize District","Belize"],["Wyoming","United States of America"],["Naama","Algeria"],["Panjshir","Afghanistan"],["Embu County","Kenya"],["Gitega","Burundi"],["Alibori","Benin"],["Haskovo","Bulgaria"],["Kratie","Cambodia"],["Brunei-Muara District","Brunei"],["Vestfold","Norway"],["Somogy County","Hungary"],["Takhar","Afghanistan"],["Alba County","Romania"],["Perlis","Malaysia"],["Copán Department","Honduras"],["Mayo-Kebbi Est","Chad"],["Yambol","Bulgaria"],["Boucle du Mouhoun","Burkina Faso"],["Nong Khai","Thailand"],["Nimba","Liberia"],["Olt","Romania"],["Mila","Algeria"],["Altai","Russia"],["Ticino","Switzerland"],["Tetovo","North Macedonia"],["Fier County","Albania"],["Limón Province","Costa Rica"],["Yau Tsim Mong District","Hong Kong"],["Trnava Region","Slovakia"],["Phitsanulok","Thailand"],["Berat County","Albania"],["Assaba","Mauritania"],["Leribe","Lesotho"],["Zala County","Hungary"],["Bamyan","Afghanistan"],["Espaillat Province","Dominican Republic"],["Kampong Cham","Cambodia"],["Ngozi","Burundi"],["Tipaza","Algeria"],["Béja Governorate","Tunisia"],["Guyane","French Guiana"],["Värmland","Sweden"],["Sahel","Burkina Faso"],["Mudug","Somalia"],["Nouakchott North","Mauritania"],["North Central Province","Sri Lanka"],["Nyandarua County","Kenya"],["Tacuarembó Department","Uruguay"],["Alaotra Mangoro","Madagascar"],["Zacapa","Guatemala"],["Basilicate","Italy"],["Sool","Somalia"],["Al Asimah","Kuwait"],["Vihiga County","Kenya"],["Hodh Ech Chargi","Mauritania"],["Bekes County","Hungary"],["Ferizaj","Kosovo"],["Arunachal Pradesh","India"],["Sonsonate Department","El Salvador"],["Veliko Tarnovo","Bulgaria"],["Azua Province","Dominican Republic"],["Central Greece","Greece"],["Umm Al Quwain","United Arab Emirates"],["Suwayda","Syria"],["Sila","Chad"],["Bubanza","Burundi"],["Pasco","Peru"],["Kamphaeng Phet","Thailand"],["Matabeleland South Province","Zimbabwe"],["Ouled Djellal","Algeria"],["Chaiyaphum","Thailand"],["Uttaradit","Thailand"],["Melaky","Madagascar"],["Trenčín Region","Slovakia"],["Korçë County","Albania"],["San Andres y Providencia","Colombia"],["Opština Nikšić","Montenegro"],["Savanes","Togo"],["Southland","New Zealand"],["Veles","North Macedonia"],["Putumayo Department","Colombia"],["Lopburi","Thailand"],["Nouakchott West","Mauritania"],["Västernorrland","Sweden"],["El Menia","Algeria"],["Halabja","Iraq"],["Kaffrine","Senegal"],["Nugaal","Somalia"],["Presidente Hayes","Paraguay"],["Veszprém","Hungary"],["Ŏtâr Méanchey","Cambodia"],["Houaphan","Laos"],["Cordillera Department","Paraguay"],["Tierra del Fuego","Argentina"],["Menabe","Madagascar"],["Boumerdes","Algeria"],["San Fernando","Trinidad and Tobago"],["Honiara","Solomon Islands"],["Gorgol","Mauritania"],["Northern State","Sudan"],["South Aegean","Greece"],["Cerro Largo","Uruguay"],["West Pokot County","Kenya"],["Chumphon","Thailand"],["Central","Botswana"],["Jowzjan","Afghanistan"],["Rumonge","Burundi"],["South-East","Botswana"],["Hiiraan","Somalia"],["Ouham","Central African Republic"],["Pazardzhik","Bulgaria"],["Tiris Zemmour","Mauritania"],["Kalasin","Thailand"],["Nana-Grébizi","Central African Republic"],["Luang Prabang Province","Laos"],["Jinotega Department","Nicaragua"],["Jelgava","Latvia"],["Mamoudzou","Mayotte"],["Caaguazú Department","Paraguay"],["Denguélé District","Ivory Coast"],["Giurgiu County","Romania"],["Ida-Virumaa","Estonia"],["Nelson Region","New Zealand"],["Corsica","France"],["Atakora","Benin"],["Kwun Tong District","Hong Kong"],["Mandoul","Chad"],["Peloponnese","Greece"],["Diffa","Niger"],["Mbomou","Central African Republic"],["East Macedonia and Thrace","Greece"],["Heves County","Hungary"],["Kericho County","Kenya"],["Guéra","Chad"],["Kef Governorate","Tunisia"],["Évora","Portugal"],["Guadeloupe","Guadeloupe"],["Zealand","Denmark"],["Suphan Buri","Thailand"],["Taita Taveta","Kenya"],["São Tomé Island","Sao Tome and Principe"],["South Caribbean Coast","Nicaragua"],["Guaviare Department","Colombia"],["Møre og Romsdal","Norway"],["Western","Fiji"],["Pursat","Cambodia"],["Sălaj County","Romania"],["","Ethiopia"],["Vorarlberg","Austria"],["Margibi County","Liberia"],["Istria","Croatia"],["Sar-e Pol Province","Afghanistan"],["Kandal","Cambodia"],["Pemba South","Tanzania"],["Jūrmala","Latvia"],["Gjilan","Kosovo"],["Usulutan","El Salvador"],["Şa‘dah","Yemen"],["Mahdia Governorate","Tunisia"],["Saint John Parish","Antigua and Barbuda"],["Kirinyaga County","Kenya"],["South Savo","Finland"],["Maha Sarakham","Thailand"],["Jendouba Governorate","Tunisia"],["Lac","Chad"],["Gostivar","North Macedonia"],["Northland","New Zealand"],["Phra Nakhon Si Ayutthaya","Thailand"],["Tshuapa","Democratic Republic of the Congo"],["Kanem","Chad"],["Phetchabun","Thailand"],["Saint Croix Island","U.S. Virgin Islands"],["Telemark","Norway"],["Kotayk","Armenia"],["Mashonaland Central","Zimbabwe"],["Ma’an","Jordan"],["Kgatleng","Botswana"],["Vysocina","Czechia"],["Covasna County","Romania"],["San Martín Department","Peru"],["Lower Austria","Austria"],["Ali Sabieh","Djibouti"],["Āfar","Ethiopia"],["Baalbek-Hermel Governorate","Lebanon"],["Kayin State","Myanmar"],["Putrajaya","Malaysia"],["Chontales Department","Nicaragua"],["Santarém","Portugal"],["Nimroz","Afghanistan"],["Jämtland","Sweden"],["Chachoengsao","Thailand"],["Huancavelica","Peru"],["Vratsa","Bulgaria"],["Phetchaburi","Thailand"],["Gabú","Guinea-Bissau"],["Plateau","Benin"],["Molise","Italy"],["Alytus","Lithuania"],["Port of Spain","Trinidad and Tobago"],["Eastern Equatoria","South Sudan"],["Pec","Kosovo"],["Likouala","Republic of the Congo"],["West Virginia","United States of America"],["Cuscatlan","El Salvador"],["Kunar","Afghanistan"],["Central Ostrobothnia","Finland"],["Valverde Province","Dominican Republic"],["Shtip","North Macedonia"],["Saipan","Northern Mariana Islands"],["Amazonas Department","Colombia"],["Orellana Province","Ecuador"],["Gabrovo","Bulgaria"],["Concepción","Paraguay"],["Bayburt Province","Turkey"],["Ngwaketsi","Botswana"],["Phang Nga","Thailand"],["Santa Bárbara Department","Honduras"],["Armavir","Armenia"],["Wadi Fira","Chad"],["Marsabit County","Kenya"],["Sabaragamuwa Province","Sri Lanka"],["Samangan","Afghanistan"],["Narathiwat","Thailand"],["Lim-Pendé","Central African Republic"],["Sidi Bouzid Governorate","Tunisia"],["Uva Province","Sri Lanka"],["Alajuela Province","Costa Rica"],["Montana","Bulgaria"],["Mono","Benin"],["Haute-Kotto","Central African Republic"],["Manchester","Jamaica"],["Santa Rosa Department","Guatemala"],["Bongolava","Madagascar"],["Middle Shabele","Somalia"],["Kyustendil","Bulgaria"],["Fitovinany Region","Madagascar"],["Surin","Thailand"],["Moyen-Ogooué","Gabon"],["Mohale's Hoek District","Lesotho"],["Freeport","Bahamas"],["Zeeland","The Netherlands"],["Gash-Barka","Eritrea"],["Sacatepéquez","Guatemala"],["Al Kufrah","Libya"],["Aysén","Chile"],["Republican Subordination","Tajikistan"],["North Western Province","Sri Lanka"],["Tindouf","Algeria"],["Carlsbad Region","Czechia"],["Centar Zhupa","North Macedonia"],["Guanacaste Province","Costa Rica"],["Sololá","Guatemala"],["Veraguas Province","Panama"],["Hermanas Mirabal","Dominican Republic"],["Mafeteng District","Lesotho"],["Sud-Ouest","Burkina Faso"],["Analanjirofo","Madagascar"],["Brod-Posavina","Croatia"],["Homa Bay County","Kenya"],["Dededo","Guam"],["North West","Sierra Leone"],["East Aimak","Mongolia"],["Clarendon","Jamaica"],["Si Sa Ket","Thailand"],["Upper Demerara-Berbice","Guyana"],["Viana do Castelo","Portugal"],["Tak","Thailand"],["Badakhshan","Afghanistan"],["Kardzhali","Bulgaria"],["Borkou","Chad"],["Helmand","Afghanistan"],["Artigas","Uruguay"],["Santa Elena","Ecuador"],["Svay Rieng","Cambodia"],["Middle Juba","Somalia"],["Pattani","Thailand"],["Tana River County","Kenya"],["Farah","Afghanistan"],["Ḩajjah","Yemen"],["Soriano","Uruguay"],["Phatthalung","Thailand"],["Amoron'i Mania","Madagascar"],["Ngouni","Gabon"],["Oshana Region","Namibia"],["Lamphun","Thailand"],["Lai Châu Province","Vietnam"],["Collines","Benin"],["Ammochostos","Cyprus"],["Göyçay","Azerbaijan"],["Selibe Phikwe","Botswana"],["Vermont","United States of America"],["Almaty Region","Kazakhstan"],["Laayoune-Sakia El Hamra","Morocco"],["Ohrid","North Macedonia"],["Elegeyo-Marakwet","Kenya"],["Nandi","Kenya"],["Dalarna","Sweden"],["Shida Kartli","Georgia"],["Troms","Norway"],["Ihorombe","Madagascar"],["Karlovac","Croatia"],["Sánchez Ramírez","Dominican Republic"],["Barda","Azerbaijan"],["Ialomița County","Romania"],["San Vicente Department","El Salvador"],["Kouffo","Benin"],["Şǝmkir","Azerbaijan"],["Ağcabǝdi","Azerbaijan"],["Naryn Region","Kyrgyzstan"],["Samegrelo and Zemo Svaneti","Georgia"],["Guairá","Paraguay"],["Atsimo-Atsinanana","Madagascar"],["Sangha","Republic of the Congo"],["Butha-Buthe","Lesotho"],["Tillabéri Region","Niger"],["Sofia","Madagascar"],["Mukdahan","Thailand"],["Tuamasaga","Samoa"],["Teleorman County","Romania"],["Western Equatoria","South Sudan"],["Gilbert Islands","Kiribati"],["Talas Region","Kyrgyzstan"],["Şamaxı","Azerbaijan"],["Durazno Department","Uruguay"],["Bougainville","Papua New Guinea"],["Pärnumaa","Estonia"],["Sukhothai","Thailand"],["Guarda","Portugal"],["Ionian Islands","Greece"],["Kidal","Mali"],["Hadjer-Lamis","Chad"],["Matabeleland North","Zimbabwe"],["Cartago Province","Costa Rica"],["La Paz Department","El Salvador"],["Al-Shahaniya","Qatar"],["Khövsgöl Province","Mongolia"],["Fatick","Senegal"],["Roi Et","Thailand"],["Gümüşhane Province","Turkey"],["El Mghair","Algeria"],["Brčko","Bosnia and Herzegovina"],["Trat","Thailand"],["Prince Edward Island","Canada"],["Kavadarci","North Macedonia"],["Lavalleja","Uruguay"],["Phrae","Thailand"],["South Sinai","Egypt"],["Kalmar","Sweden"],["Fribourg","Switzerland"],["Grand Gedeh County","Liberia"],["Gisborne","New Zealand"],["Urban Municipality of Celje","Slovenia"],["Berea","Lesotho"],["Urban Municipality of Kranj","Slovenia"],["Neuchâtel","Switzerland"],["Batha","Chad"],["Lempira Department","Honduras"],["Al Bayda","Yemen"],["Ağdam","Azerbaijan"],["Xiangkhoang","Laos"],["Fujian","Taiwan"],["Ladakh","India"],["Struga","North Macedonia"],["Tozeur Governorate","Tunisia"],["Shabwah","Yemen"],["Vatovavy Region","Madagascar"],["Cibitoke","Burundi"],["Esch-sur-Alzette","Luxembourg"],["Schaffhausen","Switzerland"],["Salyan District","Azerbaijan"],["Harghita County","Romania"],["Western North","Ghana"],["West Macedonia","Greece"],["Florida","Uruguay"],["Kainuu","Finland"],["Ouham-Pendé","Central African Republic"],["Saint Francis Xavier","Macao"],["Canar","Ecuador"],["Jalilabad","Azerbaijan"],["Ahafo","Ghana"],["Varaždin","Croatia"],["Quneitra","Syria"],["Kukës County","Albania"],["Jabal al Gharbi","Libya"],["Nyanga","Gabon"],["Hato Mayor Province","Dominican Republic"],["Kep","Cambodia"],["Pafos","Cyprus"],["Pemba North","Tanzania"],["Shefa","Vanuatu"],["San José Department","Uruguay"],["Phichit","Thailand"],["Cuvette","Republic of the Congo"],["Debub","Eritrea"],["Puntarenas Province","Costa Rica"],["Mayaro","Trinidad and Tobago"],["Maryland County","Liberia"],["Plateau-Central","Burkina Faso"],["Grisons","Switzerland"],["Eastern District","Hong Kong"],["Bragança","Portugal"],["Loei","Thailand"],["Aosta Valley","Italy"],["Barh el Gazel","Chad"],["Samut Songkhram","Thailand"],["Central Darfur","Sudan"],["East Berbice-Corentyne","Guyana"],["Carazo Department","Nicaragua"],["Borough of Arima","Trinidad and Tobago"],["Marijampolė County","Lithuania"],["Sinop","Turkey"],["Vidin","Bulgaria"],["Targovishte","Bulgaria"],["Amnat Charoen","Thailand"],["Beja","Portugal"],["Valais","Switzerland"],["Nógrád","Hungary"],["Nakhon Phanom","Thailand"],["Satun","Thailand"],["Cahul","Moldova"],["Ungheni","Moldova"],["Nong Bua Lamphu","Thailand"],["Kochani","North Macedonia"],["Kebili Governorate","Tunisia"],["Batken","Kyrgyzstan"],["Hardap Region","Namibia"],["İmişli","Azerbaijan"],["Tolna County","Hungary"],["Ahuachapan","El Salvador"],["Nordland","Norway"],["Nueva Segovia Department","Nicaragua"],["Quthing","Lesotho"],["María Trinidad Sánchez","Dominican Republic"],["Sanaag","Somalia"],["Strumica","North Macedonia"],["Kayanza","Burundi"],["North Caribbean Coast","Nicaragua"],["Western Highlands Province","Papua New Guinea"],["Zambezi Region","Namibia"],["Wadi al Hayat","Libya"],["Bafatá","Guinea-Bissau"],["Otjozondjupa Region","Namibia"],["Castelo Branco","Portugal"],["Kampong Speu Province","Cambodia"],["Siaya County","Kenya"],["Koh Kong","Cambodia"],["Lékoumou","Republic of the Congo"],["Prey Veng","Cambodia"],["Municipality of Monaco","Monaco"],["Syunik","Armenia"],["North Bank","Gambia"],["Ñeembucú Department","Paraguay"],["Dikhil","Djibouti"],["Ventspils","Latvia"],["Guidimaka","Mauritania"],["Basse-Kotto","Central African Republic"],["In Salah","Algeria"],["Telsiai","Lithuania"],["Cankuzo","Burundi"],["Zaqatala District","Azerbaijan"],["Colonia","Uruguay"],["Fajardo","Puerto Rico"],["Lakes","South Sudan"],["","Malta"],["Amazonas","Peru"],["Kémo","Central African Republic"],["Sangha-Mbaéré","Central African Republic"],["Sédhiou","Senegal"],["Samburu County","Kenya"],["Siliana Governorate","Tunisia"],["Krabi","Thailand"],["Belait","Brunei"],["Adrar","Mauritania"],["Kichevo","North Macedonia"],["Šibenik-Knin","Croatia"],["Lofa County","Liberia"],["Bayankhongor","Mongolia"],["Ogooué-Lolo","Gabon"],["Petén","Guatemala"],["Zanzibar North","Tanzania"],["Smolyan","Bulgaria"],["Sabirabad District","Azerbaijan"],["Zug","Switzerland"],["Gorno-Badakhshan","Tajikistan"],["Murzuq District","Libya"],["Ilfov","Romania"],["Uvs Province","Mongolia"],["Daykundi","Afghanistan"],["Kedougou","Senegal"],["Zagreb County","Croatia"],["Badghis","Afghanistan"],["Tboung Khmum","Cambodia"],["Rivas Department","Nicaragua"],["","Aruba"],["Îles du Vent","French Polynesia"],["Vaupés","Colombia"],["Hovd","Mongolia"],["Marlborough","New Zealand"],["Ennedi-Est","Chad"],["Toa Baja","Puerto Rico"],["Lobatse","Botswana"],["Bururi","Burundi"],["Silistra","Bulgaria"],["Innlandet","Norway"],["Övörhangay","Mongolia"],["Umm Salal","Qatar"],["George Town","Cayman Islands"],["Vega Baja","Puerto Rico"],["Kitui County","Kenya"],["Boaco Department","Nicaragua"],["Razgrad","Bulgaria"],["Centre-Sud","Burkina Faso"],["Sa Kaeo","Thailand"],["Nalut","Libya"],["Bayan-Ölgii Province","Mongolia"],["North Aegean","Greece"],["Buriram","Thailand"],["Yukon","Canada"],["Oro Province","Papua New Guinea"],["Hodh El Gharbi","Mauritania"],["Vukovar-Srijem","Croatia"],["Lipkovo","North Macedonia"],["Cataño","Puerto Rico"],["St Helier","Jersey"],["Northern","Fiji"],["Lovech","Bulgaria"],["Sisak-Moslavina","Croatia"],["Matam","Senegal"],["Chukha","Bhutan"],["Ismayilli District","Azerbaijan"],["Betsiboka","Madagascar"],["Soroca District","Moldova"],["Madang Province","Papua New Guinea"],["Trarza","Mauritania"],["Bamingui-Bangoran","Central African Republic"],["Jerash","Jordan"],["Dubrovnik-Neretva","Croatia"],["Dibër County","Albania"],["La Union","El Salvador"],["Rocha Department","Uruguay"],["Jonglei","South Sudan"],["Sofia","Bulgaria"],["Plateaux","Republic of the Congo"],["Keryneia","Cyprus"],["Pando","Bolivia"],["","Gibraltar"],["Saint Ann Parish","Jamaica"],["Al Wakrah","Qatar"],["Rēzekne","Latvia"],["Anjouan","Comoros"],["Río Negro Department","Uruguay"],["East New Britain Province","Papua New Guinea"],["Southern Highlands Province","Papua New Guinea"],["Douglas","Isle of Man"],["Siyǝzǝn","Azerbaijan"],["Treinta y Tres Department","Uruguay"],["Artvin","Turkey"],["Zanzibar Central/South","Tanzania"],["Urban Municipality of Koper","Slovenia"],["Thurgau","Switzerland"],["Qacha's Nek District","Lesotho"],["Savannah","Ghana"],["Tafielah","Jordan"],["Zhelino","North Macedonia"],["Majuro Atoll","Marshall Islands"],["Utena","Lithuania"],["Lamu","Kenya"],["Diego Martin Regional Corporation","Trinidad and Tobago"],["Northeastern Governorate","Oman"],["Gros-Islet","Saint Lucia"],["Fuzuli District","Azerbaijan"],["Zaghouan Governorate","Tunisia"],["Stung Treng","Cambodia"],["Oudômxai","Laos"],["Vientiane","Laos"],["Radovish","North Macedonia"],["Chin State","Myanmar"],["Orhei","Moldova"],["Pastaza Province","Ecuador"],["Ömnögovĭ","Mongolia"],["Kié-Ntem","Equatorial Guinea"],["El Progreso","Guatemala"],["Ogooué-Ivindo","Gabon"],["Nan","Thailand"],["Baringo","Kenya"],["Guadalcanal Province","Solomon Islands"],["Ranong province","Thailand"],["Saint George Parish","Saint Vincent and the Grenadines"],["Sal","Cabo Verde"],["Nyamira county","Kenya"],["Urban Municipality of Novo Mesto","Slovenia"],["Al Jufrah","Libya"],["Bjelovar-Bilogora","Croatia"],["Preah Vihear","Cambodia"],["Pamplemousses","Mauritius"],["Urban Municipality of Velenje","Slovenia"],["Al Jahra Governorate","Kuwait"],["Sucumbíos","Ecuador"],["Ouham-Fafa","Central African Republic"],["Caazapá","Paraguay"],["Vichada Department","Colombia"],["Phayao","Thailand"],["","Turks and Caicos Islands"],["Morona-Santiago Province","Ecuador"],["El Seíbo","Dominican Republic"],["Ağdaş","Azerbaijan"],["Loungnamtha","Laos"],["Gjirokastër County","Albania"],["Gotland","Sweden"],["Laḩij","Yemen"],["Shabran","Azerbaijan"],["Ararat","Armenia"],["Hacıqabul","Azerbaijan"],["Northern Red Sea","Eritrea"],["Tearce","North Macedonia"],["Karas Region","Namibia"],["Ohangwena Region","Namibia"],["Ardahan","Turkey"],["Nenets","Russia"],["Gagauzia","Moldova"],["Flores Department","Uruguay"],["La Rivière Anglaise","Seychelles"],["Raionul Edineţ","Moldova"],["Oshikoto Region","Namibia"],["Valmiera","Latvia"],["Ogre","Latvia"],["Karak","Jordan"],["Selenge Province","Mongolia"],["Hentiy","Mongolia"],["Kampot","Cambodia"],["Omaheke Region","Namibia"],["Călărași County","Romania"],["Ulster","Ireland"],["Oti","Ghana"],["Quba","Azerbaijan"],["Tongatapu","Tonga"],["Tharaka - Nithi","Kenya"],["Tsirang District","Bhutan"],["Portalegre","Portugal"],["Barceloneta","Puerto Rico"],["Logar","Afghanistan"],["Agsu District","Azerbaijan"],["Valle Department","Honduras"],["Koprivnica-Križevci","Croatia"],["Uthai Thani","Thailand"],["Bolívar","Ecuador"],["Timimoun","Algeria"],["Bomi County","Liberia"],["Bobonaro","Timor Leste"],["Bolikhamsai","Laos"],["Heredia Province","Costa Rica"],["Lobaye","Central African Republic"],["Kampong Thom","Cambodia"],["Căuşeni","Moldova"],["Yasothon","Thailand"],["Intibucá Department","Honduras"],["Arkhangai Province","Mongolia"],["Guayama","Puerto Rico"],["Cova Lima","Timor Leste"],["Aargau","Switzerland"],["Punakha","Bhutan"],["Nord-Est","Haiti"],["Nakhon Nayok","Thailand"],["Salavan Province","Laos"],["Southern Red Sea","Eritrea"],["Santa Catarina","Cabo Verde"],["Cayo District","Belize"],["Tauragė County","Lithuania"],["San José de Ocoa","Dominican Republic"],["Rivière du Rempart","Mauritius"],["Monte Plata Province","Dominican Republic"],["Jēkabpils Municipality","Latvia"],["San Juan/Laventille","Trinidad and Tobago"],["Kriva Palanka","North Macedonia"],["Qazax","Azerbaijan"],["Makueni County","Kenya"],["Gevgelija","North Macedonia"],["Judea and Samaria Area","Israel"],["Yigo","Guam"],["Andorra la Vella","Andorra"],["Tartar District","Azerbaijan"],["Humacao","Puerto Rico"],["Cabanas","El Salvador"],["Northwest Territories","Canada"],["Madriz Department","Nicaragua"],["Saatlı","Azerbaijan"],["Yauco","Puerto Rico"],["Brakna","Mauritania"],["Isla de la Juventud","Cuba"],["Sinoe County","Liberia"],["Xékong","Laos"],["Kwango","Democratic Republic of the Congo"],["Azores","Portugal"],["Sing Buri","Thailand"],["Castries","Saint Lucia"],["Saint Thomas Island","U.S. Virgin Islands"],["Tasman District","New Zealand"],["Boquerón Department","Paraguay"],["East Gobi Aymag","Mongolia"],["Abyan Governorate","Yemen"],["Kakheti","Georgia"],["Goygol Rayon","Azerbaijan"],["Southern Peninsula","Iceland"],["Tamuning","Guam"],["Gegharkunik","Armenia"],["Herceg Novi","Montenegro"],["Tadjourah","Djibouti"],["Negotino","North Macedonia"],["Tavush","Armenia"],["Pljevlja","Montenegro"],["Shusha","Azerbaijan"],["","Turkmenistan"],["Chari-Baguirmi","Chad"],["Chalatenango Department","El Salvador"],["Strășeni","Moldova"],["Northeast","Iceland"],["Basel-Landschaft","Switzerland"],["Ratanakiri","Cambodia"],["Tutong","Brunei"],["Ang Thong","Thailand"],["Mārupe","Latvia"],["Kurdamir District","Azerbaijan"],["Point Fortin","Trinidad and Tobago"],["Ghanzi","Botswana"],["Liquiçá","Timor Leste"],["Al Khor","Qatar"],["West New Britain Province","Papua New Guinea"],["Jwaneng","Botswana"],["Lezhë County","Albania"],["Ménaka","Mali"],["Baoruco Province","Dominican Republic"],["Neftçala","Azerbaijan"],["Centre","Haiti"],["Saint Andrew Parish","Jamaica"],["Eastern Highlands Province","Papua New Guinea"],["Cayey","Puerto Rico"],["Solothurn","Switzerland"],["Al Jawf","Yemen"],["East Sepik Province","Papua New Guinea"],["Wanica District","Suriname"],["Studenichani","North Macedonia"],["Vinica","North Macedonia"],["Sühbaatar","Mongolia"],["Bilasuvar District","Azerbaijan"],["Koungou","Mayotte"],["Bujumbura Rural","Burundi"],["Debar","North Macedonia"],["Flacq","Mauritius"],["Budva","Montenegro"],["Bocas del Toro Province","Panama"],["Urban Municipality of Ptuj","Slovenia"],["Musandam Governorate","Oman"],["Pailin","Cambodia"],["Haut-Mbomou","Central African Republic"],["Unity","South Sudan"],["Salaspils Municipality","Latvia"],["Black River","Mauritius"],["Tunapuna/Piarco","Trinidad and Tobago"],["Dzaoudzi","Mayotte"],["Sanma","Vanuatu"],["Govi-Altai Province","Mongolia"],["Aragatsotn","Armenia"],["La Paz Department","Honduras"],["Vila Real","Portugal"],["Vrapchishte","North Macedonia"],["Arta","Djibouti"],["Samtskhe-Javakheti","Georgia"],["North East","Ghana"],["Delchevo","North Macedonia"],["Viljandimaa","Estonia"],["Aileu","Timor Leste"],["Bulgan","Mongolia"],["Laghman","Afghanistan"],["Kayah State","Myanmar"],["Mohéli","Comoros"],["Ennedi-Ouest","Chad"],["Lautém","Timor Leste"],["Napo","Ecuador"],["Grand Port","Mauritius"],["Monte Cristi Province","Dominican Republic"],["Tobago","Trinidad and Tobago"],["Central Aimak","Mongolia"],["","China"],["Hînceşti","Moldova"],["Požega-Slavonia","Croatia"],["Ma’rib","Yemen"],["Thaba-Tseka","Lesotho"],["Floreşti","Moldova"],["Moka","Mauritius"],["Wele-Nzas","Equatorial Guinea"],["Misiones Department","Paraguay"],["Saint George Parish","Dominica"],["Westmoreland","Jamaica"],["Resen","North Macedonia"],["Bueng Kan","Thailand"],["St Peter Port","Guernsey"],["Ilinden","North Macedonia"],["Dajabón","Dominican Republic"],["Santiago Rodríguez","Dominican Republic"],["Ermera","Timor Leste"],["Brvenica","North Macedonia"],["Dzabkhan","Mongolia"],["Coclé","Panama"],["Wadi ash Shati'","Libya"],["Tukums Municipality","Latvia"],["Morazan","El Salvador"],["Manatí","Puerto Rico"],["Drochia","Moldova"],["Aguadilla","Puerto Rico"],["Qusar District","Azerbaijan"],["Baucau","Timor Leste"],["Ocotepeque Department","Honduras"],["Sangre Grande Regional Corporation","Trinidad and Tobago"],["Ghowr","Afghanistan"],["Bar","Montenegro"],["Schwyz","Switzerland"],["Escaldes-Engordany","Andorra"],["Inchiri","Mauritania"],["Appenzell Ausserrhoden","Switzerland"],["Ucar","Azerbaijan"],["Chukotka","Russia"],["Tovuz District","Azerbaijan"],["Beyləqan","Azerbaijan"],["Kirundo","Burundi"],["Sîngerei","Moldova"],["Chai Nat","Thailand"],["Obock","Djibouti"],["Bijelo Polje","Montenegro"],["Bogovinje","North Macedonia"],["West Bay","Cayman Islands"],["Orange Walk District","Belize"],["Zamora Chinchipe","Ecuador"],["Western Province","Papua New Guinea"],["Lower River","Gambia"],["Mangilao","Guam"],["Astara","Azerbaijan"],["Municipality of Trbovlje","Slovenia"],["Cetinje","Montenegro"],["Finnmark","Norway"],["Međimurje","Croatia"],["Cēsis Municipality","Latvia"],["Upper River","Gambia"],["Sermersooq","Greenland"],["Rarotonga","Cook Islands"],["Streymoy","Faroe Islands"],["Saint George Basseterre","Saint Kitts and Nevis"],["Eastern District","American Samoa"],["Mariehamn","Aland Islands"],["Bonaire","Bonaire, Saint Eustatius and Saba "],["","British Virgin Islands"],["Saint George Parish","Grenada"],["Pohnpei State","Micronesia"],["Funafuti","Tuvalu"],["Saint-Pierre","Saint Pierre and Miquelon"],["","Saint Barthelemy"],["","Saint Martin"],["Vaduz","Liechtenstein"],["San Marino","San Marino"],["Svalbard","Svalbard and Jan Mayen"],["","Falkland Islands"],["The Valley","Anguilla"],["Djibloho","Equatorial Guinea"],["","Sint Maarten"],["","Christmas Island"],["Uvea","Wallis and Futuna"],["Yaren District","Nauru"],["Hagatna","Guam"],["Saint Peter","Montserrat"],["Hamilton city","Bermuda"],["","Norfolk Island"],["","Vatican"],["Saint Helena","Saint Helena"],["","Niue"],["","Cocos Islands"],["","Pitcairn"],["Kerguelen","French Southern Territories"],["","South Georgia and the South Sandwich Islands"],["Saint Anthony","Montserrat"],["Melekeok","Palau"]];
// Each line is "city|index into cityRegions|latitude,longitude"
const cityLines = `Shanghai|0|31.22,121.46
Chongqing|1|29.56,106.56
Chengdu|2|30.67,104.07
Beijing|3|39.91,116.40
Guangzhou|4|23.12,113.25
Shenzhen|4|22.55,114.07
Kinshasa|5|-4.33,15.31
Istanbul|6|41.01,28.95
Lagos|7|6.45,3.39
Ho Chi Minh City|8|10.82,106.63
Tianjin|9|39.14,117.18
Wuhan|10|30.58,114.27
Lahore|11|31.56,74.35
Xi’an|12|34.26,108.93
Mumbai|13|19.07,72.88
São Paulo|14|-23.55,-46.64
Mexico City|15|19.43,-99.13
Hangzhou|16|30.29,120.16
Karachi|17|24.86,67.01
Delhi|18|28.65,77.23
Moscow|19|55.75,37.62
Dhaka|20|23.71,90.41
Seoul|21|37.57,126.98
Harbin|22|45.75,126.65
Tokyo|23|35.69,139.69
Dongguan|4|23.02,113.75
Cairo|24|30.06,31.25
Hefei|25|31.86,117.28
Johannesburg|26|-26.20,28.04
Weifang|27|36.71,119.10
Nanjing|28|32.06,118.78
Shenyang|29|41.79,123.43
Foshan|4|23.03,113.13
London|30|51.51,-0.13
New York City|31|40.71,-74.01
Jakarta|32|-6.21,106.85
Bengaluru|33|12.97,77.59
Jinan|27|36.67,117.00
Hanoi|34|21.02,105.84
Taipei|35|25.05,121.53
Lima|36|-12.04,-77.03
Bogotá|37|4.61,-74.08
Dalian|29|38.91,121.60
Hong Kong|38|22.28,114.17
Baghdad|39|33.34,44.40
Wuzhong|40|37.99,106.20
Qingdao|27|36.06,120.38
Tehran|41|35.69,51.42
Yantai|27|37.48,121.44
Hyderabad|42|17.38,78.46
Rio de Janeiro|43|-22.91,-43.18
Suzhou|28|31.30,120.60
Zhengzhou|44|34.76,113.65
Ahmedabad|45|23.03,72.59
Abidjan|46|5.35,-4.00
Nanning|47|22.82,108.32
Kunming|48|25.04,102.72
Shijiazhuang|49|38.04,114.48
Changchun|50|43.88,125.32
Pudong|0|31.24,121.50
Sydney|51|-33.87,151.21
Singapore|52|1.29,103.85
Melbourne|53|-37.81,144.96
Dar es Salaam|54|-6.82,39.27
Saint Petersburg|55|59.94,30.31
Taiyuan|56|37.87,112.56
Alexandria|57|31.20,29.92
Bangkok|58|13.75,100.50
Kano|59|12.00,8.52
Santiago|60|-33.46,-70.65
Cape Town|61|-33.93,18.42
Peshawar|62|34.01,71.58
Zibo|27|36.79,118.06
Jeddah|63|21.49,39.19
Chennai|64|13.09,80.28
Kolkata|65|22.56,88.36
Xiamen|66|24.48,118.08
Surat|45|21.20,72.83
Yangzhou|28|32.40,119.44
Huai'an|28|33.59,119.02
Guiyang|67|26.58,106.72
Yangon|68|16.81,96.16
Bao'an|4|22.55,113.88
Kabul|69|34.53,69.17
Nairobi|70|-1.28,36.82
Wuxi|28|31.57,120.29
Giza|71|30.01,31.21
Lanzhou|72|36.06,103.84
Bamako|73|12.61,-7.98
Riyadh|74|24.69,46.72
Fuzhou|66|26.06,119.31
Ürümqi|75|43.80,87.60
New Taipei City|76|25.06,121.46
Chattogram|77|22.34,91.83
Addis Ababa|78|9.02,38.75
Zaozhuang|27|34.86,117.55
Zhongshan|4|22.52,113.38
Shantou|4|23.35,116.68
Los Angeles|79|34.05,-118.24
Faisalabad|11|31.42,73.09
Dubai|80|25.08,55.31
Yokohama|81|35.43,139.65
Ningbo|16|29.88,121.55
Casablanca|82|33.59,-7.61
Ibadan|83|7.38,3.91
Puyang|16|29.46,119.89
Ankara|84|39.92,32.85
Shiyan|10|32.65,110.78
Hohhot|85|40.81,111.65
Berlin|86|52.52,13.41
Tangshan|49|39.64,118.18
Rawalpindi|11|33.60,73.05
Lüliang|56|37.52,111.14
Durban|87|-29.86,31.03
Anshan|29|41.12,122.99
Changzhou|28|31.77,119.95
Busan|88|35.10,129.03
Madrid|89|40.42,-3.70
Pyongyang|90|39.03,125.75
Pune|13|18.52,73.86
Datong|56|40.09,113.29
Bursa|91|40.20,29.06
Changsha|92|28.20,112.97
Quezon City|93|14.65,121.05
Jaipur|94|26.92,75.79
Huainan|25|32.63,117.00
Surabaya|95|-7.25,112.75
Incheon|96|37.46,126.71
Haikou|97|20.03,110.35
Caracas|98|10.49,-66.88
Kyiv|99|50.45,30.52
İzmir|100|38.41,27.14
Huizhou|4|23.11,114.42
Buenos Aires|101|-34.61,-58.38
Yinchuan|40|38.47,106.27
Taichung|35|24.15,120.68
Kanpur|102|26.47,80.35
Toronto|103|43.65,-79.38
Quito|104|-0.23,-78.52
Brisbane|105|-27.47,153.03
Luanda|106|-8.84,13.23
Baotou|85|40.65,109.84
Osaka|107|34.69,135.50
Linyi|27|35.06,118.34
Baoding|49|38.87,115.46
Kaohsiung|108|22.62,120.31
Brooklyn|31|40.65,-73.95
Guayaquil|109|-2.20,-79.89
Belo Horizonte|110|-19.92,-43.94
Minhang|0|31.11,121.37
Bazhong|2|31.87,106.74
Salvador|111|-12.98,-38.49
Abuja|112|9.06,7.50
Gazipur|20|24.00,90.42
Chicago|113|41.85,-87.65
Wenzhou|16|28.00,120.67
Bekasi|114|-6.23,106.99
Dakar|115|14.69,-17.44
Haiphong|116|20.86,106.68
Yunfu|4|22.93,112.04
Mogadishu|117|2.04,45.34
Kumasi|118|6.69,-1.62
Bandung|114|-6.92,107.61
Gujranwala|11|32.16,74.19
Medan|119|3.58,98.67
Lucknow|102|26.84,80.92
Xining|120|36.63,101.76
Ouagadougou|121|12.37,-1.53
Nagpur|13|21.15,79.08
Fortaleza|122|-3.72,-38.54
Cali|123|3.43,-76.52
Perth|124|-31.95,115.86
Daegu|125|35.87,128.60
Algiers|126|36.73,3.09
Nanchang|127|28.68,115.85
Baku|128|40.38,49.89
Nagoya|129|35.18,136.91
Rome|130|41.89,12.51
Queens|31|40.68,-73.84
Houston|131|29.76,-95.36
Mashhad|132|36.30,59.61
Shaoxing|16|30.00,120.58
Nantong|28|32.03,120.87
Baoshan|0|31.41,121.49
Gaziantep|133|37.06,37.38
Lubumbashi|134|-11.66,27.48
Manaus|135|-3.10,-60.02
Lusaka|136|-15.41,28.29
Brasília|137|-15.78,-47.93
Zhuhai|4|22.28,113.57
Santo Domingo|138|18.47,-69.89
Lomé|139|6.13,1.22
Multan|11|30.20,71.48
Havana|140|23.13,-82.38
Depok|114|-6.40,106.82
Ordos|85|39.61,109.78
Paris|141|48.85,2.35
Coimbatore|64|11.01,76.97
Qingyang|72|35.71,107.64
Port Harcourt|142|4.78,7.01
Pretoria|26|-25.74,28.19
Córdoba|143|-31.41,-64.19
Mbuji-Mayi|144|-6.14,23.59
Aleppo|145|36.20,37.16
Kunshan|28|31.38,120.95
Zunyi|67|27.69,106.91
La Paz|146|-16.50,-68.15
Lianyungang|28|34.60,119.22
Medellín|147|6.25,-75.57
Puning|4|23.31,116.17
Indore|148|22.72,75.83
Brazzaville|149|-4.27,15.28
Tashkent|150|41.26,69.22
Ganzhou|127|25.85,114.93
Almaty|151|43.25,76.91
Khartoum|152|15.55,32.53
Hamburg|153|53.55,9.99
Sapporo|154|43.07,141.35
Songjiang|0|31.03,121.22
Accra|155|5.56,-0.20
Curitiba|156|-25.43,-49.27
Sanaa|157|15.35,44.21
Conakry|158|9.54,-13.68
Tangerang|159|-6.18,106.63
Tijuana|160|32.50,-117.00
Hyderabad|17|25.40,68.38
Beirut|161|33.89,35.50
Jieyang|4|23.54,116.37
Jilin|50|43.85,126.56
Jiading|0|31.39,121.24
Bucharest|162|44.43,26.11
Camayenne|158|9.54,-13.69
Kakamega|163|0.28,34.75
Shangqiu|44|34.41,115.66
Nanchong|2|30.80,106.08
Tainan|35|22.99,120.21
Kaduna|164|10.53,7.44
Omdurman|152|15.64,32.48
Davao|165|7.07,125.61
Thāne|13|19.20,72.96
Iztapalapa|15|19.36,-99.06
Diyarbakır|166|37.91,40.22
Santa Cruz de la Sierra|167|-17.79,-63.18
Vadodara|45|22.30,73.21
Adana|168|36.99,35.33
Nanyang|44|33.01,112.55
Abu Dhabi|169|24.45,54.40
Palembang|170|-2.92,104.75
Sharjah|171|25.33,55.41
Bhopal|148|23.25,77.40
Jiangmen|4|22.58,113.08
Benin City|172|6.34,5.63
Jiangyin|28|31.91,120.26
Fuyang|25|32.90,115.82
Montréal|173|45.51,-73.59
Bayan Nur|85|40.74,107.39
Chengtangcun|27|35.08,117.19
Maracaibo|174|10.64,-71.61
Chaozhou|4|23.65,116.62
Minsk|175|53.90,27.57
Budapest|176|47.50,19.04
Qingyuan|4|23.70,113.03
Tai’an|27|36.19,117.12
Rasapūdipalem|177|17.73,83.32
Pimpri-Chinchwad|13|18.62,73.80
Caloocan|93|14.65,120.97
Warsaw|178|52.23,21.01
Soweto|26|-26.27,27.86
Semarang|179|-6.99,110.42
Puebla|180|19.05,-98.21
Vienna|181|48.21,16.37
Barcelona|182|41.39,2.16
Patna|183|25.59,85.14
Mosul|184|36.34,43.12
Kallakurichi|64|11.73,78.96
Kampala|185|0.32,32.58
Changshu|28|31.65,120.74
Rabat|186|34.01,-6.83
Recife|187|-8.05,-34.88
Phoenix|188|33.45,-112.07
Suzhou|25|33.64,116.98
Ecatepec de Morelos|189|19.60,-99.05
Lu’an|25|31.74,116.52
Valencia|190|10.16,-68.00
Ludhiana|191|30.91,75.85
Yancheng|28|33.36,120.16
Novosibirsk|192|55.02,82.93
Erbil|193|36.19,44.01
Fukuoka|194|33.60,130.42
Taizhou|28|32.49,119.91
Daqing|22|46.58,125.00
Kisangani|195|0.52,25.19
Manila|93|14.60,120.98
Wuhu|25|31.35,118.43
Santiago de Querétaro|196|20.59,-100.39
Dazhou|2|31.21,107.46
León de los Aldama|197|21.12,-101.68
Makkah|63|21.43,39.83
Philadelphia|198|39.95,-75.16
Phnom Penh|199|11.56,104.92
Guilin|47|25.28,110.30
Damascus|200|33.51,36.29
Quetta|201|30.18,67.00
Zhaoqing|4|23.05,112.46
Onitsha|202|6.15,6.79
Mianyang|2|31.47,104.68
Auckland|203|-36.85,174.76
Isfahan|204|32.65,51.67
Wanzhou|1|30.76,108.40
Astana|205|51.18,71.45
Harare|206|-17.83,31.05
Monrovia|207|6.30,-10.80
Putian|66|25.44,119.01
Kawasaki|81|35.52,139.72
Goiânia|208|-16.68,-49.25
San Antonio|131|29.42,-98.49
Kobe|209|34.69,135.18
Jinzhou|29|41.11,121.14
Stockholm|210|59.33,18.07
Ciudad Juárez|211|31.72,-106.46
Cần Thơ|212|10.04,105.79
Munich|213|48.14,11.58
Khulna|214|22.81,89.56
Belém|215|-1.46,-48.50
Yekaterinburg|216|56.86,60.62
Porto Alegre|217|-30.03,-51.23
Manhattan|31|40.78,-73.97
Nashik|13|20.00,73.79
Taizhou|16|28.66,121.43
Asunción|218|-25.29,-57.65
Yiwu|16|29.32,120.08
Zapopan|219|20.72,-103.39
Makassar|220|-5.15,119.43
Adelaide|221|-34.93,138.60
Quanzhou|66|24.91,118.59
Madurai|64|9.92,78.12
Jinhua|16|29.11,119.64
Kyoto|222|35.02,135.75
Cixi|16|30.18,121.25
Changde|92|29.03,111.70
Kuala Lumpur|223|3.14,101.69
Kayseri|224|38.73,35.49
Kaifeng|44|34.80,114.31
Karaj|225|35.83,50.99
Kathmandu|226|27.70,85.32
Daejeon|227|36.35,127.38
Baoji|12|34.37,107.24
Suqian|28|33.95,118.30
Liuzhou|47|24.32,109.41
Tirunelveli|64|8.73,77.68
Konya|228|37.87,32.48
Zhangjiagang|28|31.86,120.54
Hanjishart|229|34.39,74.34
Agra|102|27.18,78.02
South Tangerang|159|-6.29,106.72
Tabriz|230|38.08,46.29
Kharkiv|231|49.98,36.25
Xinyang|44|32.12,114.07
Jinjiang|66|24.82,118.57
Faridabad|232|28.41,77.31
Bozhou|25|33.88,115.77
Qujing|48|25.48,103.78
San Diego|79|32.72,-117.16
Gwangju|233|35.15,126.92
Zhanjiang|4|21.23,110.39
Fushun|29|41.89,123.94
Rājkot|45|22.29,70.79
Luoyang|44|34.67,112.44
Guadalajara|219|20.68,-103.35
The Bronx|31|40.85,-73.87
Guankou|92|28.16,113.63
Huế|234|16.46,107.60
Milan|235|45.46,9.19
Najafgarh|18|28.61,76.98
Lianjiang|4|21.65,110.28
N'Djamena|236|12.11,15.04
Handan|49|36.61,114.49
Bannu|62|32.99,70.60
Yichang|10|30.71,111.28
Antananarivo|237|-18.91,47.54
Heze|27|35.24,115.47
Guarulhos|14|-23.46,-46.53
Abobo|46|5.42,-4.02
Jamshedpur|238|22.80,86.19
Douala|239|4.05,9.70
Antalya|240|36.91,30.70
Tbilisi|241|41.69,44.83
Basrah|242|30.51,47.78
Dallas|131|32.78,-96.81
Saitama|243|35.91,139.66
Niamey|244|13.51,2.11
Liupanshui|67|26.59,104.83
Taguig|93|14.52,121.08
Maoming|4|21.67,110.91
Calgary|245|51.05,-114.09
Tripoli|246|32.89,13.19
Madinah|247|24.47,39.61
Yaoundé|248|3.87,11.52
Batam|249|1.15,104.02
Qinzhou|47|21.98,108.65
Luohe|44|33.57,114.03
Xiangyang|10|32.04,112.14
Yangjiang|4|21.86,111.96
Yixing|28|31.36,119.82
Pimpri|13|18.62,73.81
Da Nang|250|16.07,108.22
Amman|251|31.96,35.95
Budta|252|7.20,124.44
Belgrade|253|44.80,20.47
Biên Hòa|254|10.94,106.82
Kananga|255|-5.90,22.42
Qingpu|0|31.15,121.11
Montevideo|256|-34.90,-56.19
Xuchang|44|34.03,113.86
Kalyān|13|19.24,73.14
Zigong|2|29.34,104.78
Nizhniy Novgorod|257|56.33,44.00
Jepara|179|-6.59,110.67
Maputo|258|-25.97,32.58
Xuzhou|28|34.20,117.28
Dammam|259|26.43,50.10
Neijiang|2|29.58,105.06
Shiraz|260|29.61,52.53
Heshan|92|28.57,112.35
Dombivali|13|19.22,73.08
Kazan|261|55.79,49.12
Jining|27|35.41,116.58
Barquisimeto|262|10.06,-69.36
Shubrā al Khaymah|263|30.13,31.25
Putuo|0|31.25,121.39
Port-au-Prince|264|18.54,-72.34
Suwon|265|37.28,127.03
Liaocheng|27|36.45,116.00
Jinzhong|56|37.68,112.75
Callao|266|-12.05,-77.13
Meerut|102|28.98,77.71
Virār|13|19.46,72.81
Nowrangapur|267|19.23,82.55
Karbala|268|32.62,44.02
Changzhi|56|36.18,113.11
Tianshui|72|34.58,105.74
Sadr City|39|33.39,44.46
Yangpu|0|31.26,121.52
Mombasa|269|-4.05,39.66
Mandalay|270|21.97,96.08
Srinagar|229|34.09,74.81
Barranquilla|271|10.97,-74.78
Chelyabinsk|272|55.16,61.43
Mérida|273|20.97,-89.62
Hiroshima|274|34.40,132.45
Santiago de los Caballeros|275|19.45,-70.69
Shymkent|276|42.31,69.60
Weinan|12|34.50,109.51
Ghāziābād|102|28.67,77.44
Matola|277|-25.96,32.46
Dhanbad|238|23.80,86.43
Arequipa|278|-16.40,-71.54
Fes|279|34.03,-5.00
Gustavo Adolfo Madero|15|19.49,-99.11
Nouakchott|280|18.09,-15.98
Jiaxing|16|30.75,120.75
Aurangabad|13|19.88,75.34
Zhongwei|40|37.51,105.19
Omsk|281|54.99,73.37
Pikine|115|14.76,-17.39
Pekanbaru|249|0.52,101.44
Panjin|29|41.12,122.07
Prague|282|50.09,14.42
Varanasi|102|25.32,83.01
Jiujiang|127|29.70,116.00
Samara|283|53.21,50.14
Aba|284|5.11,7.37
Amritsar|191|31.62,74.88
Birmingham|30|52.48,-1.90
Copenhagen|285|55.68,12.57
Sofia|286|42.70,23.32
Anyang|44|36.10,114.38
Yerevan|287|40.18,44.51
Vijayawada|177|16.51,80.65
Fengxiang|0|30.86,121.47
Bijie|67|27.30,105.29
Monterrey|288|25.68,-100.32
Kigali|289|-1.95,30.06
Rostov-on-Don|290|47.22,39.71
Zhuzhou|92|27.83,113.15
Rui’an|16|27.78,120.66
Malingao|291|7.16,124.47
Touba|292|14.86,-15.88
Ufa|293|54.74,55.97
Ranchi|238|23.34,85.31
Zoucheng|27|35.40,116.97
Shangrao|127|28.45,117.94
Lilongwe|294|-13.97,33.79
Huaibei|25|33.97,116.79
Maiduguri|295|11.85,13.16
Xuhui|0|31.20,121.45
Meishan|2|30.04,103.84
Mwanza|296|-2.52,32.90
Ulsan|297|35.54,129.31
Sendai|298|38.27,140.87
Krasnoyarsk|299|56.04,92.93
Fuzhou|127|27.96,116.33
Bandar Lampung|300|-5.43,105.26
Guigang|47|23.12,109.59
Oslo|301|59.91,10.75
Jabalpur|148|23.17,79.95
Ilorin|302|8.50,4.54
Aden|303|12.78,45.04
Bogor|114|-6.59,106.79
Ciudad Nezahualcoyotl|189|19.40,-99.01
Hengyang|92|26.89,112.62
Prayagraj|102|25.44,81.84
Trujillo|304|-8.12,-79.03
Visakhapatnam|177|17.68,83.20
Goyang-si|265|37.66,126.83
Yulin|47|22.63,110.15
Jodhpur|94|26.27,73.01
Gwalior|148|26.23,78.17
Jingzhou|10|30.35,112.19
Gqeberha|305|-33.96,25.61
Voronezh|306|51.67,39.19
Xinxiang|44|35.19,113.80
Yichun|127|27.83,114.40
Sokoto|307|13.06,5.24
Jos|308|9.93,8.89
Tangier|309|35.77,-5.80
Xianyang|12|34.34,108.70
Mexicali|160|32.63,-115.45
Pointe-Noire|310|-4.78,11.86
Maceió|311|-9.67,-35.74
Campinas|14|-22.91,-47.06
Sanya|97|18.25,109.51
Rangpur|312|25.75,89.25
Kirkuk|313|35.47,44.39
Ashgabat|314|37.95,58.38
Shaoguan|4|24.80,113.58
Howrah|65|22.58,88.32
Raipur|315|21.23,81.63
Changwon|316|35.23,128.68
Longyan|66|25.07,117.02
Köln|317|50.93,6.95
Dublin|318|53.33,-6.25
Tiruchirappalli|64|10.82,78.70
Yongzhou|92|26.42,111.61
Brussels|319|50.85,4.35
Zamboanga|320|6.91,122.07
Ottawa|103|45.41,-75.70
Huzhou|16|30.87,120.09
Xinyi|4|22.37,110.95
Volgograd|321|48.71,44.50
Khartoum North|152|15.65,32.53
Edmonton|245|53.55,-113.47
Wuwei|72|37.93,102.63
Jacksonville|322|30.33,-81.66
Fort Worth|131|32.73,-97.32
Yishui|27|35.78,118.63
Hanzhong|12|33.08,107.02
Hezhou|47|24.40,111.57
Kota|94|25.18,75.84
Zhu Cheng City|27|36.00,119.40
Dongying|27|37.46,118.49
Luzhou|2|28.89,105.43
San Jose|79|37.34,-121.89
Sholapur|13|17.67,75.91
Marrakesh|323|31.63,-8.00
Guatemala City|324|14.64,-90.51
Meizhou|4|24.29,116.12
Yueyang|92|29.37,113.09
Laiwu|27|36.19,117.66
Lviv|325|49.84,24.02
Esenyurt|6|41.03,28.68
Perm|326|58.01,56.25
Zaria|164|11.11,7.72
Chiba|327|35.60,140.12
Pingdingshan|44|33.73,113.32
Ciudad Guayana|328|8.35,-62.64
Sargodha|11|32.09,72.67
Dnipro|329|48.47,35.04
Austin|131|30.27,-97.74
Managua|330|12.13,-86.25
Bengbu|25|32.94,117.36
Salé|186|34.05,-6.80
Jerusalem|331|31.77,35.22
Chandigarh|332|30.74,76.79
Feicheng|27|36.25,116.77
Cebu City|333|10.32,123.89
Sanhe|49|39.98,117.07
Guli|16|28.88,120.03
Tiruppur|64|11.12,77.35
Guwahati|334|26.18,91.75
Xiangtan|92|27.85,112.90
Linfen|56|36.09,111.52
Victoria|335|22.29,114.14
Zhenjiang|28|32.21,119.46
Enugu|336|6.44,7.50
Rosario|337|-32.95,-60.64
Sulţānah|247|24.49,39.59
Huludao|29|40.75,120.84
Hubballi|33|15.35,75.13
Padang|338|-0.95,100.35
Kitakyushu|194|33.85,130.85
Taiz|339|13.58,44.02
Kingston|340|18.00,-76.79
Baoshan|48|25.12,99.16
Chihuahua|211|28.64,-106.09
Nay Pyi Taw|341|19.75,96.13
Eskişehir|342|39.78,30.52
Mysuru|33|12.30,76.64
Chengde|49|40.95,117.96
Salem|64|11.65,78.16
São Luís|343|-2.53,-44.30
Seongnam-si|265|37.44,127.14
Cartagena|344|10.40,-75.49
Antipolo|345|14.63,121.12
Columbus|346|39.96,-83.00
Sialkot|11|32.49,74.53
Charlotte|347|35.23,-80.84
Laibin|47|23.75,109.22
Warri|348|5.52,5.75
Naples|349|40.85,14.27
Xiaogan|10|30.93,113.92
Wuchuan|4|21.46,110.77
Odesa|350|46.49,30.74
Campo Grande|351|-20.44,-54.65
Ziyang|2|30.12,104.65
Bobo-Dioulasso|352|11.18,-4.29
Bahawalpur|11|29.40,71.68
Quzhou|16|28.96,118.87
Blantyre|353|-15.78,35.01
Donetsk|354|48.02,37.80
Abū Ghurayb|39|33.31,44.18
Qom|355|34.64,50.88
Bishkek|356|42.87,74.59
Krasnodar|357|45.05,38.98
Natal|358|-5.79,-35.21
Pingxiang|127|27.62,113.85
Malang|95|-7.98,112.63
Cancún|359|21.17,-86.85
Indianapolis|360|39.77,-86.16
Gurugram|232|28.46,77.03
Bhubaneswar|267|20.27,85.83
El Alto|146|-16.50,-68.16
Zhoushan|16|29.99,122.20
Qiqihar|22|47.34,123.96
Mulenvos|106|-8.87,13.33
Sulaymaniyah|361|35.56,45.43
Marseille|362|43.30,5.38
Bhiwandi|13|19.30,73.06
Soshanguve|26|-25.47,28.10
Laiyang|27|36.98,120.71
Daye|10|30.08,114.95
Teresina|363|-5.09,-42.80
Ankang|12|32.68,109.02
Jalandhar|191|31.33,75.58
Rotterdam|364|51.92,4.48
Langfang|49|39.52,116.71
Lhasa|365|29.65,91.10
Duque de Caxias|43|-22.79,-43.31
Viana|106|-8.91,13.37
Jiaozuo|44|35.24,113.24
Samarinda|366|-0.49,117.15
Benxi|29|41.29,123.77
Wanxian|1|30.82,108.37
Guang’an|2|30.47,106.64
Johor Bahru|367|1.47,103.76
Arifwala|11|30.29,73.07
Pasig City|93|14.59,121.06
Cheongju-si|368|36.64,127.49
Kanayannur|369|9.97,76.27
Tegucigalpa|370|14.08,-87.21
Bucheon-si|265|37.50,126.78
Thanh Hóa|371|19.80,105.77
Turin|372|45.07,7.69
Al Ain City|169|24.19,55.76
Libreville|373|0.39,9.45
Saratov|374|51.54,45.99
Ulan Bator|375|47.91,106.88
Weihai|27|37.51,122.11
Takeo|376|10.99,104.78
Nova Iguaçu|43|-22.76,-43.45
Cochabamba|377|-17.38,-66.16
Ahvaz|378|31.32,48.68
Vientiane|379|17.97,102.60
São Bernardo do Campo|14|-23.69,-46.56
Shangyu|16|30.02,120.87
Xinyu|127|27.80,114.93
Pietermaritzburg|87|-29.62,30.39
Yibin|2|28.76,104.64
Naucalpan de Juárez|189|19.48,-99.24
Kampung Baru Subang|380|3.15,101.53
Bouaké|381|7.69,-5.03
Taicang|28|31.45,121.09
San Francisco|79|37.77,-122.42
Sakai|107|34.58,135.47
Valencia|382|39.47,-0.38
Jinshan|0|30.84,121.29
Chenzhou|92|25.80,113.03
João Pessoa|383|-7.12,-34.86
Bukavu|384|-2.49,28.84
Kraków|385|50.06,19.94
Dandong|29|40.13,124.39
Barcelona|386|10.14,-64.69
Bangui|387|4.36,18.55
Hermosillo|388|29.09,-110.97
Bhayandar|13|19.30,72.85
Culiacán|389|24.80,-107.39
Petaling Jaya|380|3.11,101.61
Anqing|25|30.51,117.05
Oran|390|35.70,-0.64
Freetown|391|8.49,-13.24
San Pedro Sula|392|15.51,-88.03
Narela|18|28.85,77.09
Xingtai|49|37.06,114.49
Niigata|393|37.92,139.04
Muscat|394|23.58,58.41
Zarqa|395|32.07,36.09
Çankaya|84|39.92,32.86
Küçükçekmece|6|40.99,28.77
Hamamatsu|396|34.70,137.73
Kolwezi|397|-10.71,25.47
Vinh|398|18.67,105.69
Thiruvananthapuram|369|8.49,76.95
Zhaotong|48|27.32,103.72
Panzhihua|2|26.59,101.71
Chuzhou|25|32.32,118.30
Seattle|399|47.61,-122.33
Port Said|400|31.27,32.30
Cúcuta|401|7.91,-72.50
Homs|402|34.72,36.73
Xuancheng|25|30.95,118.76
Ibb|403|13.97,44.18
Tasikmalaya|114|-7.33,108.22
Nampula|404|-15.12,39.27
Bujumbura|405|-3.38,29.36
Tyumen|406|57.15,65.53
Erzurum|407|39.91,41.28
Anshun|67|26.25,105.93
Dodoma|408|-6.17,35.74
Rajshahi|409|24.37,88.60
Dera Ismail Khan|62|31.83,70.90
Sorocaba|14|-23.50,-47.46
Wuzhou|47|23.48,111.29
Ipoh|410|4.58,101.08
Qinhuangdao|49|39.94,119.59
Benghazi|411|32.11,20.07
Uberlândia|110|-18.92,-48.28
Alīgarh|102|27.88,78.07
Shaoyang|92|27.24,111.46
Malatya|412|38.35,38.32
Winnipeg|413|49.88,-97.15
Ōta|23|35.56,139.72
Andijon|414|40.78,72.35
Bareilly|102|28.37,79.43
Buraydah|415|26.33,43.97
Hegang|22|47.35,130.29
Morelia|416|19.70,-101.18
Riga|417|56.95,24.11
Zhuanghe|29|39.70,122.99
Amsterdam|418|52.37,4.89
Cagayan de Oro|419|8.48,124.65
Ma’anshan|25|31.69,118.51
Shah Alam|380|3.09,101.53
Bağcılar|6|41.04,28.86
Shizuishan|40|38.98,106.39
Kumamoto|420|32.81,130.69
Oyo|83|7.85,3.93
Serang|159|-6.12,106.15
Torreón|421|25.54,-103.42
Deyang|2|31.13,104.38
Abeokuta|422|7.16,3.35
Al Ḩudaydah|423|14.80,42.95
Yangquan|56|37.86,113.56
Akure|424|7.25,5.19
Denver|425|39.74,-104.98
Osasco|14|-23.53,-46.79
Kikolo|106|-8.78,13.33
Maianga|106|-8.85,13.24
São José dos Campos|14|-23.18,-45.89
Aihara|81|35.60,139.32
Evaton|26|-26.53,27.85
Valenzuela|93|14.70,120.97
Muzaffarābād|426|34.37,73.47
Okayama|427|34.65,133.93
San Luis Potosí|428|22.15,-100.97
Aguascalientes|429|21.88,-102.28
General Santos|291|6.11,125.17
Zhumadian|44|32.98,114.03
Morādābād|102|28.84,78.78
Sagamihara|81|35.57,139.24
Mississauga|103|43.58,-79.66
Namangan|430|41.00,71.67
Zaporizhzhya|431|47.85,35.12
Zanzibar|432|-6.16,39.20
Saltillo|421|25.43,-100.98
Latakia|433|35.53,35.79
Warangal|42|18.00,79.58
Paranaque City|93|14.48,121.02
Tolyatti|283|53.53,49.35
Santo Domingo Oeste|434|18.50,-70.00
Santo Domingo Este|434|18.49,-69.85
Battagram|62|34.68,73.02
Suez|435|29.97,32.53
Ribeirão Preto|14|-21.18,-47.81
Agadir|436|30.42,-9.60
Sarajevo|437|43.85,18.36
Balikpapan|366|-1.27,116.83
Changning|0|31.22,121.42
Bauchi|438|10.31,9.84
Shizuoka|396|34.98,138.38
Tunis|439|36.82,10.17
Zhangjiakou|49|40.78,114.87
Washington|440|38.90,-77.04
Nashville|441|36.17,-86.78
Fuxin|29|42.02,121.66
Ta’if|63|21.27,40.42
Changsha|4|22.38,112.68
Huangshi|10|30.25,115.05
Liaoyang|29|41.27,123.17
Hlaingthaya|68|16.85,96.07
Beira|442|-19.84,34.84
Hongkou|0|31.25,121.49
Zaragoza|443|41.66,-0.88
Sevilla|444|37.38,-5.97
Baise|47|23.89,106.63
Pontianak|445|-0.03,109.33
Situbondo|95|-7.71,114.01
Agege|7|6.62,3.33
Binzhou|27|37.37,118.02
Oklahoma City|446|35.47,-97.52
Yuncheng|56|35.02,110.99
Dezhou|27|37.45,116.37
Dushanbe|447|38.54,68.78
Cotonou|448|6.37,2.42
El Paso|131|31.76,-106.49
Gorakhpur|102|26.77,83.37
Guadalupe|288|25.68,-100.26
Wrocław|449|51.10,17.03
Denpasar|450|-8.65,115.22
Guntur|177|16.30,80.46
Katsina|451|12.99,7.60
Sanmenxia|44|34.78,111.19
E’zhou|10|30.40,114.89
Camama|106|-8.94,13.27
Tabuk|452|28.40,36.57
Kitwe|453|-12.80,28.21
Bulawayo|454|-20.15,28.58
Mudanjiang|22|44.55,129.63
Aracaju|455|-10.91,-37.07
Joinville|456|-26.30,-48.85
Athens|457|37.98,23.73
Zagreb|458|45.81,15.98
Leshan|2|29.56,103.76
Santo André|14|-23.66,-46.54
Vancouver|459|49.25,-123.12
Rizhao|27|35.41,119.53
Helsinki|460|60.17,24.94
Cheonan|461|36.81,127.15
Acapulco de Juárez|462|16.85,-99.91
Dongcun|27|36.78,121.16
Banjarmasin|463|-3.32,114.59
Puducherry|464|11.93,79.83
Suining|2|30.51,105.57
Brampton|103|43.68,-79.77
Huangpu|0|31.24,121.48
Golfe|106|-8.87,13.26
Puyang|44|35.76,115.04
Soacha|465|4.58,-74.22
Boston|466|42.36,-71.06
Tlalnepantla|189|19.54,-99.20
Portland|467|45.52,-122.68
Calumbo|468|-9.15,13.42
Tlaquepaque|219|20.64,-103.29
Frankfurt am Main|469|50.12,8.68
Macau|470|22.20,113.55
Palermo|471|38.12,13.36
Izhevsk|472|56.85,53.20
Colombo|473|6.94,79.85
Maturín|474|9.75,-63.18
Amravati|13|20.93,77.75
Lingyuan|29|41.24,119.40
Detroit|475|42.33,-83.05
Mingguang|25|32.78,117.96
Osogbo|476|7.77,4.56
Bikaner|94|28.02,73.31
Jaboatão dos Guararapes|187|-8.11,-35.01
Hoji ya Henda|106|-8.81,13.29
Las Vegas|477|36.17,-115.14
Hwaseong-si|265|37.21,126.82
Gold Coast|105|-28.00,153.43
Łódź|478|51.77,19.47
Jeonju|479|35.82,127.15
Chongming|0|31.62,121.70
Al Aḩmadī|480|29.08,48.08
Cuenca|481|-2.90,-79.00
Chisinau|482|47.01,28.86
Likasi|134|-10.98,26.74
Jambi City|483|-1.60,103.62
Hebi|44|35.73,114.29
Comilla|77|23.46,91.19
Tshikapa|484|-6.42,20.80
Chunian|11|30.97,73.98
Kochi|369|9.94,76.26
Memphis|441|35.15,-90.05
Jingmen|10|31.03,112.20
Barnaul|485|53.36,83.73
Piura|486|-5.18,-80.66
Siping|50|43.16,124.38
Bhilai|315|21.21,81.43
Ndola|453|-12.96,28.64
Contagem|110|-19.93,-44.05
Ulyanovsk|487|54.33,48.39
Djibouti|488|11.59,43.15
Glasgow|489|55.87,-4.26
Panshan|29|41.19,122.05
Louisville|490|38.25,-85.76
Irkutsk|491|52.30,104.29
Ansan-si|265|37.32,126.82
Al Mansurah|492|31.04,31.38
Kermanshah|493|34.31,47.06
Jiaozhou|27|36.28,120.00
Düsseldorf|317|51.22,6.78
Suizhou|10|31.71,113.36
Villa Nueva|324|14.53,-90.59
Khabarovsk|494|48.46,135.10
Cuiabá|495|-15.60,-56.10
Arusha|496|-3.37,36.68
Feira de Santana|111|-12.27,-38.97
Las Piñas|93|14.45,120.98
Chizhou|25|30.66,117.48
Coyoacán|15|19.35,-99.16
Stuttgart|497|48.78,9.18
Ya'an|2|29.99,103.00
Cuttack|267|20.46,85.88
Borivli|13|19.23,72.86
Chiclayo|498|-6.77,-79.85
Yaroslavl|499|57.63,39.87
Gothenburg|500|57.71,11.97
Kawaguchi|243|35.81,139.71
Bukit Rahman Putra|380|3.22,101.56
Jhang Sadr|11|31.27,72.32
Ha'il|501|27.52,41.69
Bhavnagar|45|21.76,72.15
Benoni|26|-26.19,28.32
Vladivostok|502|43.11,131.87
Tuxtla|503|16.75,-93.12
Kryvyy Rih|329|47.91,33.39
Sanming|66|26.25,117.62
Islamabad|504|33.72,73.04
Sāngli|13|16.85,74.56
Jamnagar|45|22.47,70.07
Lubango|505|-14.92,13.49
Pokhara|506|28.27,83.97
Shuangyashan|22|46.68,131.13
Borama|507|9.94,43.18
Luancheng|49|37.88,114.65
Makhachkala|508|42.98,47.50
Anyang-si|265|37.39,126.93
Huambo|509|-12.78,15.74
Samarkand|510|39.65,66.96
Mengzi|48|23.37,103.38
Kagoshima|511|31.57,130.55
Mukalla|512|14.54,49.12
Rasht|513|37.28,49.59
Mar del Plata|514|-38.00,-57.56
Essen|317|51.46,7.01
Al Maḩallah al Kubrá|515|30.97,31.17
Málaga|444|36.72,-4.42
Shekhupura|11|31.71,73.99
Yingkou|29|40.66,122.23
Zhangzhou|66|24.51,117.66
Reynosa|516|26.08,-98.28
Thuận An|8|10.92,106.71
Dortmund|317|51.51,7.47
Baltimore|517|39.29,-76.61
Pelentong|367|1.52,103.82
Cimahi|114|-6.87,107.54
Londrina|156|-23.31,-51.16
Bucaramanga|518|7.12,-73.12
Genoa|519|44.40,8.94
Hachiōji|23|35.66,139.32
Malacca|520|2.20,102.24
Nha Trang|521|12.25,109.19
Kerman|522|30.28,57.08
Orūmīyeh|523|37.55,45.08
Bahçelievler|6|41.00,28.86
Tanta|515|30.79,31.00
Jammu|229|32.74,74.86
Iskandar Puteri|367|1.39,103.62
Calamba|345|14.21,121.17
Tlalpan|15|19.30,-99.16
Herāt|524|34.35,62.20
Dongsheng|85|39.82,109.98
Gujrat|11|32.57,74.08
Tomsk|525|56.50,84.98
Ümraniye|6|41.02,29.12
Shihezi|75|44.30,86.04
Nakuru|526|-0.31,36.07
Hamilton|103|43.25,-79.85
Irbid|527|32.56,35.85
Manchester|30|53.48,-2.24
Kota Bharu|528|6.12,102.24
Surrey|459|49.11,-122.83
Meknes|279|33.89,-5.55
Puente Alto|60|-33.61,-70.58
Nyala|529|12.05,24.88
Xinmin|29|41.99,122.83
Dresden|530|51.05,13.74
Orenburg|531|51.77,55.10
Albuquerque|532|35.08,-106.65
Bokāro|238|23.67,86.15
Asmara|533|15.34,38.93
Sukkur|17|27.70,68.86
Milwaukee|534|43.04,-87.91
Wenchang|97|19.55,110.80
Ile-Ife|476|7.48,4.56
Gombe|535|10.29,11.17
Hamhŭng|536|39.92,127.54
Kemerovo|537|55.35,86.10
Nasiriyah|538|31.06,46.26
Bloemfontein|539|-29.12,26.21
Sheffield|30|53.38,-1.47
Santiago de Cuba|540|20.02,-75.82
Cuautitlán Izcalli|189|19.64,-99.22
Benguela|541|-12.58,13.40
Chuxiong|48|25.04,101.55
Balbala|488|11.56,43.11
Huaihua|92|27.56,110.00
Sishui|27|35.65,117.28
Muntinlupa|345|14.39,121.05
Zahedan|542|29.50,60.86
Banqiao|76|25.01,121.47
Nanded|13|19.16,77.31
Kozhikode|369|11.25,75.78
Ulanqab|85|40.99,113.13
Cabinda|543|-5.56,12.19
Ajegunle|7|6.45,3.33
Pristina|544|42.67,21.17
Ogbia|545|4.69,6.32
Jiamusi|22|46.80,130.31
Korla|75|41.76,86.15
Kolhāpur|13|16.70,74.23
Porto Velho|546|-8.76,-63.90
San Miguel de Tucumán|547|-26.82,-65.21
Kuantan|548|3.81,103.33
Sevastopol|549|44.61,33.52
Nellore|177|14.45,79.99
Bremen|550|53.08,8.81
Wanning|97|18.80,110.38
Owerri|551|5.48,7.03
Kota Kuala Muda|552|5.59,100.37
Sungai Petani|552|5.65,100.49
Xinzhou|56|38.41,112.73
Kotō|420|32.78,130.75
Kalaburagi|33|17.34,76.84
Tucson|188|32.22,-110.93
Selayang Baru Utara|380|3.25,101.67
Vilnius|553|54.69,25.28
Ajmer|94|26.45,74.64
Pingdu|27|36.78,119.95
Fresno|79|36.75,-119.77
Mbeya|554|-8.90,33.45
Juiz de Fora|110|-21.76,-43.35
Jebel Ali|80|25.00,55.11
Calabar|555|4.96,8.33
Oujda|556|34.68,-1.91
Novokuznetsk|537|53.76,87.14
Ryazan’|557|54.63,39.70
Ji’an|127|27.12,114.98
Sahiwal|11|30.67,73.10
Mersin|558|36.81,34.64
Nilüfer|91|40.21,28.92
Leeds|30|53.80,-1.55
Poznań|559|52.41,16.93
Aqsu|75|41.18,80.28
Ebute Ikorodu|7|6.60,3.49
Ananindeua|215|-1.37,-48.37
Tanggu|9|39.02,117.65
Pasir Gudang|367|1.46,103.91
Astrakhan|560|46.35,48.04
Okara|11|30.81,73.45
Nansana|185|0.36,32.53
Kimhae|316|35.23,128.88
Ar Raqqah|561|35.95,39.01
Québec|173|46.81,-71.21
Cuauhtémoc|15|19.45,-99.15
Shangluo|12|33.87,109.93
Himeji|209|34.82,134.70
Ibagué|562|4.44,-75.20
Antwerp|563|51.22,4.40
Assiut|564|27.18,31.18
Hamadān|565|34.80,48.51
Qionghai|97|19.24,110.46
Aparecida de Goiânia|208|-16.82,-49.24
Cangzhou|49|38.31,116.85
Mohammadpur|409|24.90,88.53
Surakarta|179|-7.56,110.83
Yuanping|56|38.72,112.76
San Salvador|566|13.69,-89.19
Beihai|47|21.48,109.12
Van|567|38.49,43.38
Sacramento|79|38.58,-121.49
Thủ Đức|8|10.85,106.77
Üsküdar|6|41.02,29.01
Penza|568|53.20,45.01
Mazār-e Sharīf|569|36.71,67.11
Kandahār|570|31.61,65.71
Hengshui|49|37.74,115.68
Dehradun|571|30.32,78.03
Erode|64|11.34,77.73
Lyon|572|45.75,4.85
Salta|573|-24.81,-65.42
Serra|574|-20.13,-40.31
Esenler|6|41.04,28.88
Daxing’anling|22|52.33,124.71
Qui Nhon|575|13.78,109.22
Al Fayyum|576|29.31,30.84
Durgapur|65|23.52,87.31
Utsunomiya|577|36.57,139.88
Victoria de Durango|578|24.02,-104.66
Belford Roxo|43|-22.76,-43.40
Lisbon|579|38.73,-9.15
Rahim Yar Khan|11|28.42,70.30
Ulhasnagar|13|19.22,73.15
Guangyuan|2|32.44,105.82
Loni|102|28.75,77.29
Siliguri|65|26.71,88.43
Nuremberg|213|49.45,11.08
Niterói|43|-22.88,-43.10
Ujjain|148|23.18,75.78
Hannover|580|52.37,9.73
Edinburgh|489|55.95,-3.20
Macapá|581|0.04,-51.07
Xianning|10|29.84,114.32
Toulouse|582|43.60,1.44
Thembisa|26|-26.00,28.23
Carrefour|264|18.53,-72.40
Matsuyama|583|33.84,132.77
Bilimora|45|20.77,72.96
Kasur|11|31.12,74.45
Atlanta|584|33.75,-84.39
Heroica Matamoros|516|25.88,-97.50
Makati City|93|14.55,121.03
Tonghua|50|41.72,125.93
Mianzhu, Deyang, Sichuan|2|31.34,104.22
Naberezhnyye Chelny|261|55.74,52.42
Lipetsk|585|52.59,39.55
Kikwit|586|-5.04,18.82
Florianópolis|456|-27.60,-48.55
Banan|1|29.38,106.54
Newcastle|51|-32.93,151.78
Tuen Mun|587|22.39,113.97
Zhangye|72|38.93,100.45
Kirov|588|58.60,49.66
Kashgar|75|39.47,75.99
Mukim Pulai|367|1.53,103.67
Najrān|589|17.49,44.13
Zhoukou|44|33.61,114.65
Leipzig|530|51.34,12.37
Pingliang|72|35.54,106.69
Duisburg|317|51.43,6.77
Āsansol|65|23.68,86.98
Arāk|590|34.09,49.70
Maipú|60|-33.51,-70.77
Homyel'|591|52.43,30.98
Aktobe|592|50.28,57.21
Kota Kinabalu|593|5.97,116.07
Talatona|106|-8.92,13.19
Kampung Larkin Lama|367|1.50,103.74
Kota Damansara|380|3.15,101.58
Jalalpur Pirwala|11|29.51,71.22
Mangaluru|33|12.92,74.86
Zhucheng|27|35.99,119.40
Santa Marta|594|11.24,-74.19
Matsudo|327|35.78,139.90
Hāthazāri|77|22.51,91.81
Lapu-Lapu City|333|10.31,123.95
Karagandy|595|49.80,73.10
Loudi|92|27.73,111.99
Liverpool|30|53.41,-2.98
Sha Tin|596|22.38,114.18
Dera Ghazi Khan|11|30.05,70.64
Hecun|49|36.53,114.11
Higashiosaka|107|34.67,135.58
Pindi Bhattian|11|31.90,73.27
Cheboksary|597|56.13,47.25
Pohang|598|36.03,129.36
Shanwei|4|22.78,115.35
Montería|599|8.75,-75.88
Ruiru|600|-1.15,36.96
Valledupar|601|10.47,-73.25
Belagavi|33|15.85,74.50
Ajman|602|25.40,55.48
Jianshui|48|24.28,101.22
Sancaktepe|6|41.00,29.23
Port Sudan|603|19.62,37.22
Toluca|189|19.29,-99.65
Ciudad López Mateos|189|19.54,-99.23
Al Khuşūş|263|30.15,31.32
Jeju City|604|33.51,126.52
Gdańsk|605|54.35,18.65
Miami|322|25.77,-80.19
Omaha|606|41.26,-95.94
Nishinomiya|209|34.72,135.33
Masina|5|-4.38,15.39
Sahāranpur|102|29.97,77.55
Vellore|64|12.92,79.13
Kurashiki|427|34.58,133.77
Campos dos Goytacazes|43|-21.75,-41.33
Angeles City|607|15.15,120.58
Bhātpāra|65|22.87,88.40
Jijiga|608|9.35,42.80
Tula|609|54.20,37.62
Najaf|610|32.03,44.35
Raleigh|347|35.77,-78.64
Imus|345|14.43,120.94
Xichang|2|27.90,102.26
Malegaon|13|20.55,74.53
Zaoyang|10|32.13,112.75
São José do Rio Preto|14|-20.82,-49.38
Caxias do Sul|217|-29.17,-51.18
Karabağlar|100|38.38,27.13
Okene|611|7.55,6.24
Uijeongbu-si|265|37.74,127.05
Bristol|30|51.46,-2.60
East London|305|-33.02,27.91
Chéngguān Qū|365|29.64,91.04
Yazd|612|31.90,54.37
Hargeysa|613|9.56,44.06
Ōita|614|33.23,131.60
Jincheng|56|35.50,112.83
Hongjiang|92|27.11,110.00
Modīnagar|102|28.83,77.57
Taoyuan|35|24.99,121.30
Eldoret|615|0.52,35.27
Kansas City|616|39.10,-94.58
Yan’an|12|36.60,109.49
Kaliningrad|617|54.71,20.51
Skopje|618|42.00,21.43
Kupang|619|-10.17,123.61
Vereeniging|26|-26.67,27.93
The Hague|364|52.08,4.30
Long Beach|79|33.77,-118.19
Gaya|183|24.80,85.00
Iloilo|620|10.70,122.56
Shouguang|27|36.88,118.74
Jingdezhen|127|29.29,117.21
Murcia|621|37.99,-1.13
Mesa|188|33.42,-111.82
Halifax|622|44.64,-63.58
Morogoro|623|-6.82,37.66
Marikina City|93|14.65,121.11
Kenitra|186|34.26,-6.58
Seeb|394|23.67,58.19
Cilegon|159|-6.01,106.05
Mykolayiv|624|46.98,31.99
Fukuyama|274|34.48,133.37
Staten Island|31|40.56,-74.14
Nanping|66|26.64,118.17
Pereira|625|4.81,-75.69
Ciudad Apodaca|288|25.78,-100.19
São João de Meriti|43|-22.80,-43.37
Ambattur|64|13.10,80.16
Kanazawa|626|36.60,136.62
Gonder|627|12.60,37.47
Mandaluyong City|93|14.58,121.04
Mixco|324|14.63,-90.61
Paju|265|37.76,126.77
Jardim Presidente Dutra|14|-23.43,-46.43
Longshan|50|42.89,125.14
Ikare|424|7.53,5.75
Nova Vida|106|-8.91,13.22
Vũng Tàu|8|10.35,107.08
Maracay|628|10.25,-67.59
Tamale|629|9.40,-0.84
Heyuan|4|23.73,114.68
Dĩ An|8|10.91,106.77
Kira|185|0.40,32.63
Esna|630|25.29,32.55
Huangshan|25|29.71,118.31
Ḩamāh|631|35.13,36.76
Jalgaon|13|21.00,75.57
Kurnool|177|15.83,78.04
Yola|632|9.21,12.48
Tieling|29|42.29,123.84
Rạch Giá|633|10.01,105.08
Amagasaki|209|34.72,135.42
Manado|634|1.48,124.85
Santo Domingo de los Colorados|635|-0.25,-79.18
Ţarţūs|636|34.89,35.89
Mek'ele|637|13.50,39.48
Nazrēt|638|8.55,39.27
Colorado Springs|425|38.83,-104.82
Huancayo|639|-12.07,-75.21
Al Hillah|640|32.46,44.42
Mbandaka|641|0.05,18.26
Malanje|642|-9.54,16.34
Namp’o|643|38.74,125.41
Ciudad General Escobedo|288|25.80,-100.32
Bacolod City|620|10.67,122.95
Virginia Beach|644|36.85,-75.98
Wafangdian|29|39.62,122.01
Mansilingan|620|10.63,122.98
Kahama|645|-3.83,32.60
Hsinchu|35|24.80,120.97
Katsushika|23|35.73,139.85
Bornova|100|38.48,27.24
Rāmgundam|42|18.80,79.45
Batman|646|37.89,41.13
Yongji|56|34.87,110.44
Lishui|16|28.46,119.91
Udaipur|94|24.59,73.71
Warder|608|6.97,45.34
Wenshan City|48|23.36,104.25
Eslamshahr|41|35.55,51.24
Juba|647|4.85,31.58
Muratpaşa|240|36.89,30.76
Bắc Giang|648|21.27,106.19
Şanlıurfa|649|37.17,38.79
Kursk|650|51.73,36.18
Maheshtala|65|22.51,88.25
Nam Định|651|20.43,106.18
Constantine|652|36.37,6.61
Patiāla|191|30.34,76.39
Boksburg|26|-26.21,28.26
Basuo|97|19.10,108.67
Campina Grande|383|-7.23,-35.88
Ensenada|160|31.87,-116.60
Elazığ|653|38.67,39.22
Jundiaí|14|-23.19,-46.88
Xochimilco|15|19.25,-99.10
Shyamnagar|65|22.83,88.37
Dasmariñas|345|14.33,120.94
Zhangjiajie|92|29.13,110.48
Mataram|654|-8.58,116.12
Korhogo|655|9.46,-5.63
Piracicaba|14|-22.73,-47.65
Fujisawa|81|35.35,139.48
Bissau|656|11.86,-15.60
Zhongxiang|10|31.17,112.58
Sandakan|593|5.84,118.12
Mawlamyine|657|16.49,97.63
Laval|173|45.57,-73.69
Palma|658|39.57,2.65
Montes Claros|110|-16.73,-43.86
Sunch’ŏn|659|39.43,125.93
Sultangazi|6|41.11,28.87
Uyo|660|5.05,7.93
Bei’an|22|48.27,126.60
Davangere|33|14.47,75.93
Macheng|10|31.18,115.02
Ado-Ekiti|661|7.62,5.22
Manizales|662|5.07,-75.51
Masan|233|35.13,126.83
Buôn Ma Thuột|663|12.67,108.04
Stavropol|664|45.03,41.96
Shuozhou|56|39.32,112.42
Kashiwa|327|35.86,139.98
Ogbomoso|83|8.13,4.24
Tel Aviv|665|32.08,34.78
Buenaventura|123|3.58,-77.00
Welkom|539|-27.98,26.74
Sham Shui Po|666|22.33,114.16
Machida|23|35.54,139.45
Zagazig|667|30.59,31.50
Ismailia|668|30.60,32.27
Ningde|66|26.66,119.52
Akola|13|20.71,77.00
Kima Kieza|106|-8.83,13.30
Cusco|669|-13.53,-71.97
Jiuquan|72|39.74,98.52
Veracruz|670|19.18,-96.14
Bryansk|671|53.27,34.32
Maltepe|6|40.94,29.16
Sumgayit|672|40.59,49.67
Tando Bago|17|24.79,68.97
Kuala Terengganu|673|5.33,103.14
Toyota|129|35.08,137.15
Matadi|674|-5.84,13.46
Al Kharj|74|24.16,47.33
Wong Tai Sin|675|22.35,114.18
Minna|676|9.62,6.55
Mandaluyong|93|14.58,121.04
Xalapa de Enríquez|670|19.53,-96.92
Rajpur Sonarpur|65|22.44,88.43
Bratislava|677|48.15,17.11
Taman Petaling|223|3.20,101.65
Shinagawa|583|33.64,133.01
Al Ḩasakah|678|36.50,40.75
Luxor|679|25.70,32.64
London|103|42.98,-81.23
Awasa|680|7.06,38.48
Chimoio|681|-19.12,33.48
Tando Allahyar|17|25.46,68.72
Daloa|682|6.88,-6.45
Bogura|409|24.85,89.37
Barra da Tijuca|43|-23.00,-43.37
Dingxi|72|35.57,104.62
Bamenda|683|5.96,10.15
Tver|684|56.86,35.90
Thái Nguyên|685|21.59,105.85
Boa Vista|686|2.82,-60.67
Rio Branco|687|-9.97,-67.81
Oakland|79|37.80,-122.27
Christchurch|688|-43.53,172.63
Korba|315|22.35,82.70
Takamatsu|689|34.33,134.05
Kowloon City|690|22.33,114.19
Santos|14|-23.96,-46.33
Tirana|691|41.33,19.82
Petrolina|187|-9.40,-40.50
Mauá|14|-23.67,-46.46
San Juan|692|18.47,-66.11
Alor Setar|552|6.12,100.36
Tongchuan|12|34.90,108.95
Pasay|93|14.54,121.00
Nuevo Laredo|516|27.48,-99.52
Toyama|693|36.70,137.22
Tétouan|309|35.58,-5.37
Zürich|694|47.37,8.55
Beylikdüzü|6|40.98,28.64
Việt Trì|695|21.32,105.40
Azcapotzalco|15|19.49,-99.19
Tampa|322|27.95,-82.46
Bunamwaya|185|0.25,32.56
Magnitogorsk|272|53.40,59.01
Tulsa|446|36.15,-95.99
Jhānsi|102|25.46,78.58
Tseung Kwan O|696|22.33,114.25
Ciudad Bolívar|328|8.12,-63.55
Kampung Kangkar Teberau|367|1.53,103.75
Koumassi|46|5.30,-3.97
San Nicolás de los Garza|288|25.74,-100.30
Guyuan|40|36.01,106.28
Minneapolis|697|44.98,-93.26
Jayapura|698|-2.53,140.72
Thoothukudi|64|8.77,78.13
Ardabīl|699|38.25,48.29
Ballari|33|15.14,76.92
Chaoyang|29|41.57,120.46
Gaza|700|31.50,34.47
Maringá|156|-23.43,-51.94
Yokosuka|81|35.28,139.67
Kom Ombo|701|24.48,32.95
Nagasaki|702|32.75,129.88
Gujangbagh|75|37.11,79.93
Tonalá|219|20.62,-103.24
Zhijiang|10|30.42,111.75
Panama City|703|8.99,-79.52
Uvira|384|-3.40,29.14
Hirakata|107|34.81,135.65
Ivanovo|704|57.00,40.97
Cumaná|705|10.46,-64.18
Newcastle|87|-27.76,29.93
Gumi|598|36.11,128.34
Brno|706|49.20,16.61
Jixi|22|45.29,130.96
Diadema|14|-23.69,-46.62
Kuching|707|1.55,110.33
Gifu|708|35.42,136.76
Caruaru|187|-8.28,-35.98
Tongling|25|30.95,117.78
Tarlac City|607|15.48,120.60
Toyonaka|107|34.78,135.47
Kassala|709|15.45,36.40
Miyazaki|710|31.92,131.42
Lekki|7|6.45,3.48
Antofagasta|711|-23.65,-70.40
Bhāgalpur|183|25.24,86.97
Agartala|712|23.84,91.28
Bida|676|9.08,6.01
Bunia|713|1.56,30.25
Antakya|714|36.21,36.16
Quận Mười|8|10.77,106.67
Sunshine Coast|105|-26.66,153.08
Kisumu|715|-0.10,34.76
Luhansk|716|48.57,39.31
Bengkulu|717|-3.80,102.27
Barinas|718|8.62,-70.23
Hancheng|12|35.46,110.43
Vitória da Conquista|111|-14.87,-40.84
Wichita|719|37.69,-97.34
Al Hoceïma|309|35.25,-3.94
Szczecin|720|53.43,14.55
Delmas|264|18.54,-72.30
Liaozhong|29|41.51,122.72
Vila Velha|574|-20.33,-40.29
Bologna|721|44.49,11.34
Sejong|722|36.59,127.29
Cazenga|106|-8.84,13.28
Samsun|723|41.28,36.34
Tallinn|724|59.44,24.75
Tanga|725|-5.07,39.10
El Obeid|726|13.18,30.22
Lobito|541|-12.36,13.54
Saurimo|727|-9.66,20.39
Bauru|14|-22.31,-49.06
Bello|147|6.34,-75.56
Pasto|728|1.21,-77.28
Gaomi|27|36.38,119.75
Santa Fe|337|-31.65,-60.71
San-Pédro|729|4.75,-6.64
Gauriganj|102|26.21,81.69
Makurdi|730|7.73,8.52
Palu|731|-0.91,119.87
Takoradi|732|4.90,-1.76
Samut Prakan|733|13.60,100.60
Arlington|131|32.74,-97.11
Khamis Mushait|734|18.30,42.73
Ambato|735|-1.25,-78.62
Carapicuíba|14|-23.52,-46.84
Ojo de Agua|189|19.68,-99.01
Windhoek|736|-22.56,17.08
Abomey-Calavi|737|6.45,2.36
Bochum|317|51.48,7.22
Suita|107|34.76,135.52
Chak Jhumra|11|31.57,73.18
Kahramanmaraş|738|37.58,36.93
Chongzuo|47|22.38,107.37
Okazaki|129|34.95,137.17
Xico|189|19.28,-98.94
Iztacalco|15|19.40,-99.10
Kākināda|177|16.96,82.24
Betim|110|-19.97,-44.20
Las Palmas de Gran Canaria|739|28.10,-15.42
Cotabato|252|7.22,124.25
Bawshar|394|23.58,58.40
Latur|13|18.40,76.57
Tanzhou|4|22.26,113.47
Wellington|740|-41.29,174.78
Mazatlán|389|23.22,-106.42
Nizhny Tagil|216|57.92,59.97
Irapuato|197|20.67,-101.36
Ichinomiya|129|35.30,136.80
Aswān|701|24.09,32.90
Savar|20|23.85,90.25
Iaşi|741|47.17,27.60
Krugersdorp|26|-26.09,27.78
Pānihāti|65|22.69,88.37
Shibganj|409|25.00,89.32
Caucaia|122|-3.74,-38.65
Iquitos|742|-3.75,-73.25
Toyohashi|129|34.77,137.38
Hechuan|1|29.99,106.26
Pétionville|264|18.51,-72.29
Utrecht|743|52.09,5.12
Rajamahendravaram|177|17.01,81.78
Cariacica|574|-20.26,-40.42
Yogyakarta|744|-7.80,110.36
Dhule|13|20.90,74.78
Yanzhou|27|35.55,116.83
Minato|745|34.22,135.15
Puchong|380|3.00,101.62
Ondo|424|7.09,4.84
Pingyin|27|36.28,116.45
Rohtak|232|28.89,76.59
Bhawana|11|31.57,72.65
Rustenburg|746|-25.67,27.24
Bakersfield|79|35.37,-119.02
Xuanhua|49|40.61,115.06
Emalahleni|747|-25.87,29.23
Bafoussam|748|5.48,10.42
Thủ Dầu Một|8|10.98,106.65
Takasaki|749|36.33,139.02
Seremban|750|2.73,101.94
Miguel Hidalgo|15|19.43,-99.20
Nagano|751|36.65,138.18
Tawau|593|4.24,117.89
Cardiff|752|51.48,-3.18
Dachang|0|31.31,121.42
Đống Đa|34|21.01,105.83
Chitungwiza|206|-18.01,31.08
Fenghuang|92|27.94,109.60
Umuahia|284|5.52,7.49
Puerto La Cruz|386|10.21,-64.63
Uşak|753|38.67,29.41
Bharatpur|226|27.68,84.44
Itaquaquecetuba|14|-23.49,-46.35
Natore|409|24.41,88.99
6th of October City|71|29.82,31.05
Leicester|30|52.64,-1.13
Cascavel|156|-24.96,-53.46
Canberra|754|-35.28,149.13
Avellaneda|514|-34.66,-58.37
Praia Grande|14|-24.01,-46.40
Nara-shi|755|34.69,135.80
Florence|756|43.78,11.25
Ahilyanagar|13|19.09,74.74
Kollam|369|8.88,76.58
Huanggang|10|30.45,114.87
Bradford|30|53.79,-1.75
Sukabumi|114|-6.92,106.93
Bilāspur|315|22.08,82.16
Malabon|93|14.67,120.94
Franca|14|-20.54,-47.40
Cleveland|346|41.50,-81.70
Iseyin|83|7.97,3.60
Etobicoke|103|43.64,-79.57
Yenagoa|545|4.93,6.27
Gboko|730|7.32,9.00
Samba|106|-8.88,13.20
Olinda|187|-8.01,-34.86
Pyeongtaek|265|36.99,127.09
Petare|757|10.48,-66.81
Bến Cát|8|11.15,106.60
Anqiu|27|36.43,119.19
Alanya|240|36.54,32.00
Larkana|17|27.56,68.21
Al Qadarif|758|14.03,35.38
Hrodna|759|53.68,23.83
Cibinong|114|-6.48,106.85
Nawabshah|17|26.24,68.40
New Orleans|760|29.95,-90.08
Keelung|35|25.13,121.74
Malmö|761|55.61,13.00
Jizhou|49|37.55,115.57
Manukau City|203|-36.99,174.88
Maradi|762|13.50,7.10
Burewala|11|30.17,72.65
Ataşehir|6|40.98,29.12
Blumenau|456|-26.92,-49.07
Nanqiao|0|30.92,121.45
Mingora|62|34.78,72.36
Santarém|215|-2.44,-54.71
Wuppertal|317|51.26,7.15
Ulan-Ude|763|51.83,107.60
Huocheng|75|44.05,80.87
Ijebu Ode|422|6.82,3.92
Maseru|764|-29.32,27.48
Bhilwara|94|25.35,74.64
Aurora|425|39.73,-104.83
Viciebsk|765|55.19,30.20
Sultanbeyli|6|40.96,29.27
Taraz|766|42.90,71.37
Yangsan|316|35.34,129.03
San Jose del Monte|607|14.81,121.05
Abū al-Kahṣīb|242|30.44,47.88
Gwangmyeong|265|37.48,126.87
Zanjan|767|36.68,48.50
Neiva|768|2.93,-75.28
Iwaki|769|37.05,140.88
Vladimir|770|56.14,40.40
Tete|771|-16.16,33.59
Bacoor|345|14.46,120.94
Uberaba|110|-19.75,-47.93
Wakayama|745|34.23,135.17
Brahmapur|267|19.31,84.79
Fengshan|108|22.63,120.36
Fatih|6|41.02,28.94
Misratah|772|32.38,15.09
Cuíto|773|-12.38,16.93
Benito Juarez|15|19.40,-99.16
Qyzylorda|774|44.85,65.51
Sinjhoro|17|26.03,68.81
Kawagoe|243|35.91,139.49
Takatsuki|107|34.85,135.62
Muzaffarpur|183|26.12,85.39
Tapachula de Córdova y Ordóñez|503|14.91,-92.26
Lhoka|365|29.24,91.77
Villahermosa|775|17.99,-92.94
Setapak|380|3.21,101.73
Mahilioŭ|776|53.91,30.34
Bandar Abbas|777|27.19,56.28
Ras Al Khaimah|778|25.79,55.94
Cabimas|174|10.40,-71.45
Kendari|779|-3.98,122.52
Honolulu|780|21.31,-157.86
Anaheim|79|33.84,-117.91
Tarsus|558|36.92,34.89
Pengze|127|29.90,116.55
Bahir Dar|627|11.59,37.39
Punāsa|148|22.24,76.39
Xilinhot|85|43.94,116.07
São José dos Pinhais|156|-25.53,-49.21
Quelimane|781|-17.88,36.89
Arkhangel’sk|782|64.55,40.55
Muzaffarnagar|102|29.47,77.70
Hulunbuir|85|49.21,119.76
Dumai|249|1.67,101.44
Sikasso|783|11.32,-5.67
Sanandaj|784|35.31,47.00
Chita|785|52.04,113.49
San Pedro|345|14.36,121.05
Alicante|382|38.35,-0.48
Bimbo|786|4.26,18.42
Kalemyo|787|23.19,94.06
Belfast|788|54.60,-5.93
Long Bien|34|21.03,105.90
Camagüey|789|21.38,-77.92
Bilbao|790|43.26,-2.93
Ambon|791|-3.70,128.18
Brest|792|52.11,23.72
Ribeirão das Neves|110|-19.77,-44.09
Chifeng|85|42.27,118.96
Central Coast|51|-33.43,151.37
Corrientes|793|-27.47,-58.83
Hŭngnam|536|39.84,127.63
Gwagwalada|112|8.94,7.08
Avadi|64|13.11,80.11
Yunlong|28|34.25,117.25
Koshigaya|243|35.89,139.79
Coventry|30|52.41,-1.51
Belgorod|794|50.60,36.58
Toamasina|795|-18.15,49.40
Logan City|105|-27.64,153.11
Ōtsu|796|35.00,135.87
Kosti|797|13.16,32.66
Qitaihe|22|45.77,131.00
Doha|798|25.29,51.53
Kadapa|177|14.48,78.82
Nakano|23|35.70,139.67
Cirebon|114|-6.71,108.56
Turmero|628|10.23,-67.47
Tokorozawa|243|35.80,139.47
Cabanatuan City|607|15.49,120.97
Pizhou|28|34.31,117.95
Dire Dawa|799|9.59,41.87
Annaba|800|36.90,7.77
Nice|362|43.70,7.27
Iligan|419|8.23,124.24
Soledad|271|10.92,-74.76
Temara|186|33.93,-6.91
Paulista|187|-7.94,-34.87
Obalende|7|6.45,3.42
Kukatpally|42|17.48,78.41
Laixi|27|36.86,120.53
Dihok|801|36.87,42.99
Kaluga|802|54.53,36.27
Bắc Từ Liêm|34|21.07,105.75
Celaya|197|20.52,-100.81
Serekunda|803|13.44,-16.68
Kafrul|20|23.79,90.37
Karşıyaka|100|38.46,27.11
Port-Vladimir|804|69.42,33.11
Makiyivka|354|48.05,37.93
Cuernavaca|805|18.93,-99.23
Markham|103|43.87,-79.27
São Vicente|14|-23.96,-46.39
Kaesŏng|806|37.97,126.55
Tungi|20|23.89,90.40
Vinnytsya|807|49.23,28.47
Randburg|26|-26.09,28.00
Safi|323|32.30,-9.24
Simferopol|808|44.96,34.11
Lublin|809|51.25,22.57
Pelotas|217|-31.77,-52.34
San José|810|9.93,-84.08
Orlando|322|28.54,-81.38
Viña del Mar|811|-33.02,-71.55
Qazvin|812|36.27,50.00
Asahikawa|154|43.77,142.36
Kāmārhāti|65|22.67,88.37
Tepic|813|21.51,-104.89
Wŏnju|814|37.35,127.95
Wad Medani|815|14.40,33.52
Quận Mười Một|8|10.76,106.64
Nukus|816|42.46,59.61
Konak|100|38.40,27.10
Maebashi|749|36.40,139.08
Kita|23|35.75,139.73
Ciudad Victoria|516|23.74,-99.14
Soledad de Graciano Sánchez|428|22.19,-100.94
Kochi|817|33.55,133.53
Bielefeld|317|52.03,8.53
Blida|818|36.47,2.83
Kwai Chung|819|22.37,114.14
Mandaue City|333|10.32,123.92
Ganja|820|40.68,46.36
Khorramshahr|378|30.44,48.18
Bonn|317|50.73,7.10
Mathura|102|27.50,77.67
Hechi|47|24.69,108.08
Bydgoszcz|821|53.12,18.01
Smolensk|822|54.78,32.05
Oral|823|51.25,51.43
Khorramabad|824|33.49,48.36
Soyapango|566|13.71,-89.14
Tongshan|28|34.18,117.16
Guédiawaye|115|14.77,-17.40
Plovdiv|825|42.15,24.75
Ciudad Obregón|388|27.49,-109.94
Wŏnsan|826|39.15,127.44
Pavlodar|827|52.28,76.97
Chānda|13|19.95,79.30
Canoas|217|-29.92,-51.18
Kōriyama|769|37.40,140.38
Sochi|357|43.60,39.72
Aksaray|828|38.37,34.03
Vijayapura|33|16.82,75.72
Chipata|829|-13.63,32.65
Chongjin|830|41.80,129.78
Yanji|50|42.89,129.50
Roodepoort|26|-26.16,27.87
Pucallpa|831|-8.38,-74.55
Mogi das Cruzes|14|-23.52,-46.19
Córdoba|444|37.89,-4.77
Birkenhead|30|53.39,-3.01
Nantes|832|47.22,-1.55
Ilesa|476|7.63,4.74
Pekalongan|179|-6.89,109.68
Bhatara|20|23.80,90.45
Espoo|460|60.21,24.65
Kikuyu|600|-1.25,36.66
Kluang|367|2.03,103.32
Lincang|48|23.88,100.09
Nottingham|30|52.95,-1.15
Ramiros|106|-9.06,13.05
Al ‘Amārah|833|31.84,47.14
Volzhsky|321|48.79,44.78
Vaughan|103|43.84,-79.50
Xingyi|67|25.10,104.91
Shivamogga|33|13.93,75.57
Alwar|94|27.56,76.62
Uíge|834|-7.61,15.06
Taubaté|14|-23.03,-45.56
Ixtapaluca|189|19.31,-98.88
Osh|835|40.53,72.80
Portoviejo|836|-1.06,-80.45
Villavicencio|837|4.13,-73.63
Man’gyŏngdae-ri|90|38.99,125.66
Camaçari|111|-12.70,-38.32
San Miguelito|703|9.05,-79.47
Shāhjānpur|102|27.88,79.91
Lexington|490|37.99,-84.48
Tantou|4|22.75,113.83
Suzano|14|-23.54,-46.31
Anápolis|208|-16.33,-48.95
Kaech’ŏn|659|39.70,125.89
Jūnāgadh|45|21.52,70.46
Islington|30|51.54,-0.10
Hoa Lư|651|20.26,105.98
Holguín|838|20.89,-76.26
Öskemen|839|49.97,82.61
Tsuen Wan|840|22.37,114.11
Zinder|841|13.81,8.99
Saransk|842|54.18,45.17
Al Diwaniyah|843|31.99,44.93
Varna|844|43.22,27.91
Hafizabad|11|32.07,73.69
Marne La Vallée|141|48.84,2.64
Palangkaraya|845|-2.21,113.92
Damanhur|846|31.03,30.47
Chiniot|11|31.72,72.98
Popayán|847|2.44,-76.61
Reading|30|51.46,-0.97
Geita|848|-2.87,32.23
Constanţa|849|44.18,28.63
New Delhi|18|28.62,77.21
Thessaloníki|850|40.64,22.93
Thiès|851|14.79,-16.93
Naha|852|26.21,127.68
Riverside|79|33.95,-117.40
Baicheng|50|45.62,122.83
Chimbote|853|-9.08,-78.59
Bari|854|41.12,16.87
Barueri|14|-23.51,-46.88
Corpus Christi|131|27.80,-97.40
Thrissur|369|10.52,76.22
Cherepovets|855|59.13,37.90
Eloy Alfaro|109|-2.17,-79.84
Al-Kut|856|32.51,45.82
Muar|367|2.04,102.57
Şişli|6|41.06,28.99
Lexington-Fayette|490|38.05,-84.46
Maroua|857|10.59,14.32
Kingston upon Hull|30|53.74,-0.34
Preston|30|53.76,-2.70
Lianshan|29|40.76,120.85
Denizli|858|37.77,29.09
Ikeja|7|6.60,3.34
New Cairo|24|30.03,31.47
Vitória|574|-20.32,-40.34
Palmira|123|3.53,-76.30
Vologda|855|59.22,39.88
Iligan City|291|8.25,124.40
Catania|471|37.49,15.07
Nizāmābād|42|18.67,78.10
Cincinnati|346|39.13,-84.51
Percut|119|3.63,98.86
Coatzacoalcos|670|18.15,-94.44
Santa Ana|79|33.75,-117.87
Sariwŏn-si|859|38.51,125.76
Botshabelo|539|-29.27,26.73
Butuan|860|8.95,125.54
Shahrīār|41|35.66,51.06
Qods|41|35.72,51.11
Gia Lâm|34|21.02,105.94
Kurgan|861|55.45,65.34
Tampico|516|22.29,-97.88
Akowonjo|7|6.61,3.31
Cabuyao|345|14.27,121.13
Tabora|862|-5.02,32.83
Kasugai|129|35.25,136.97
An Nhơn|575|13.89,109.11
Alimosho|7|6.61,3.30
Ciudad Benito Juárez|288|25.65,-100.09
Münster|317|51.96,7.63
Mannheim|497|49.49,8.47
Karawang|114|-6.31,107.32
Akita|863|39.72,140.12
Tumkūr|33|13.34,77.10
Chinju|316|35.19,128.08
Parbhani|13|19.27,76.77
Hisar|232|29.15,75.72
Iksan|479|35.94,126.95
Fīrozābād|102|27.15,78.40
Palmas|864|-10.17,-48.33
Vladikavkaz|865|43.04,44.67
Port-de-Paix|866|19.94,-72.83
Damietta|867|31.42,31.81
Posadas|868|-27.39,-55.92
Parauapebas|215|-6.07,-49.90
Brakpan|26|-26.24,28.37
Stockton|79|37.96,-121.29
Juazeiro do Norte|122|-7.21,-39.32
Yokkaichi|869|34.97,136.62
Kulti|65|23.73,86.84
Tláhuac|15|19.29,-99.01
Sapele|348|5.89,5.68
Kashan|204|33.98,51.43
Kāshān|204|34.00,51.44
Pittsburgh|198|40.44,-80.00
Armenia|870|4.54,-75.67
Santa Catarina|288|25.67,-100.46
Sumbawanga|871|-7.97,31.62
Orël|872|52.97,36.08
Akashi|209|34.66,135.01
Hai Bà Trưng|34|21.01,105.85
Kurume|194|33.32,130.52
Graz|873|47.07,15.44
Saint Paul|697|44.94,-93.09
Nghi Sơn|371|19.33,105.82
Karnāl|232|29.69,76.98
Changyi|27|36.85,119.39
Ciudad del Este|874|-25.50,-54.65
Rosetta|846|31.40,30.42
Barddhamān|65|23.26,87.86
Kediri|95|-7.82,112.02
Solwezi|875|-12.17,26.39
Augsburg|213|48.37,10.90
Valladolid|876|41.66,-4.72
Miri|707|4.40,113.99
Xinyi|28|34.38,118.35
Mardan|62|34.20,72.05
Surgut|877|61.26,73.42
Swansea|752|51.62,-3.94
San Pablo|345|14.07,121.33
Newcastle upon Tyne|30|54.97,-1.61
Gundupālaiyam|464|11.94,79.80
Várzea Grande|495|-15.65,-56.13
Gatineau|173|45.48,-75.70
Yangshuo|47|24.78,110.49
Biñan|345|14.34,121.08
Winejok|878|9.01,27.57
Mérida|879|8.58,-71.17
Linqu|27|36.52,118.54
Uruapan|416|19.42,-102.06
Pātan|226|27.68,85.31
Fergana|880|40.38,71.78
Bahía Blanca|514|-38.72,-62.27
Santol|607|15.16,120.57
Kaolack|881|14.15,-16.07
Jember|95|-8.17,113.70
Aomori|882|40.82,140.73
Bārāsat|65|22.72,88.48
Mulugu|42|18.19,79.94
Foz do Iguaçu|156|-25.55,-54.59
Bihār Sharīf|183|25.20,85.52
Zaxo|801|37.15,42.69
Tegal|179|-6.87,109.14
Grozny|883|43.31,45.69
Boma|674|-5.85,13.05
Bāli|65|22.65,88.34
Pu'er|48|22.79,100.97
Rāmpur|102|28.81,79.03
Darbhanga|183|26.15,85.90
Panipat|232|29.39,76.97
Mwene|397|-9.82,22.87
Białystok|884|53.13,23.16
São José|456|-27.62,-48.63
Rufisque|115|14.72,-17.27
Murmansk|804|68.97,33.10
Tirupati|177|13.64,79.42
Southend-on-Sea|30|51.54,0.71
Petrópolis|43|-22.50,-43.18
Guarujá|14|-23.99,-46.26
Itajaí|456|-26.91,-48.66
Lincoln|606|40.80,-96.67
Phu Quoc|633|10.22,103.97
Baiyin|72|36.55,104.17
Fukushima|769|37.75,140.47
Bergen|885|60.39,5.32
Greater Noida|102|28.50,77.54
Noida|102|28.58,77.33
Tambov|886|52.74,41.44
Vigo|887|42.23,-8.72
Aizawl|888|23.73,92.72
Banjarbaru|463|-3.44,114.84
Thanh Xuân|34|20.99,105.80
Al Hufūf|259|25.36,49.59
Cholula|180|19.06,-98.30
Gandhinagar|45|23.22,72.68
Semey|889|50.42,80.25
Cầu Giấy|34|21.03,105.80
Dindigul|64|10.37,77.98
Ponta Grossa|156|-25.09,-50.16
Gaozhou|4|21.92,110.86
Kamoke|11|31.98,74.22
Limeira|14|-22.56,-47.40
Thanjavur|64|10.79,79.14
Kariega|305|-33.76,25.40
Adıyaman|890|37.76,38.28
Al Mubarraz|259|25.41,49.59
Resistencia|891|-27.46,-58.99
Morioka|892|39.70,141.15
Atyrau|893|47.10,51.88
Xiuying|97|20.00,110.29
San Cristóbal|894|7.77,-72.24
Cileungsi|114|-6.39,106.96
Karīmnagar|42|18.44,79.13
Victoria|459|48.44,-123.35
Anchorage|895|61.22,-149.90
Dewas|148|22.97,76.06
Batna|896|35.56,6.17
Kaunas|897|54.90,23.91
Sonīpat|232|28.99,77.02
Machala|898|-3.26,-79.96
Wiesbaden|469|50.09,8.24
Meads|490|38.41,-82.71
Kabwe|899|-14.45,28.45
Sinŭiju|900|40.10,124.40
Ibaraki|107|34.82,135.57
Bắc Ninh|648|21.19,106.08
Ichalkaranji|13|16.69,74.46
Phú Mỹ|8|10.63,107.07
Ceilândia|137|-15.81,-48.13
Katowice|901|50.26,19.02
Adapazarı|902|40.78,30.40
Cluj-Napoca|903|46.77,23.60
Gunpo|265|37.37,126.95
Songea|904|-10.68,35.65
Butembo|905|0.14,29.29
Tacna|906|-18.01,-70.25
Tin Shui Wai|907|22.46,114.00
Long Xuyên|633|10.39,105.44
Bathinda|191|30.21,74.94
Henderson|477|36.04,-114.98
Jālna|13|19.84,75.89
Sekondi|732|4.93,-1.71
São Gonçalo|43|-22.83,-43.05
Kyengera|185|0.30,32.50
Greensboro|347|36.07,-79.79
Haifa|908|32.81,35.00
Århus|909|56.16,10.21
Dengzhou|44|32.68,112.09
Artux|75|39.71,76.18
Chuncheon|814|37.88,127.73
Alto Barinas|718|8.59,-70.23
Mbour|851|14.42,-16.96
Brighton|30|50.83,-0.14
Karlsruhe|497|49.01,8.40
Port Moresby|910|-9.48,147.15
Minya|911|28.09,30.76
Plano|131|33.02,-96.70
Marabá|215|-5.38,-49.13
Ichihara|327|35.52,140.08
Qibao|0|31.15,121.36
Kirāri Sulemānnagar|18|28.70,77.06
Cainta|345|14.58,121.12
Satna|148|24.58,80.83
Geelong|53|-38.15,144.36
Chernihiv|912|51.51,31.29
Xinyuan|75|43.43,83.25
Chapecó|456|-27.10,-52.62
Ba Vì|34|21.08,105.38
Valparaíso|811|-33.04,-71.63
Ica|913|-14.08,-75.73
Purnia|183|25.78,87.47
Newark|914|40.74,-74.17
Itagüí|147|6.18,-75.60
Villa Nicolás Romero|189|19.63,-99.32
Gebze|915|40.80,29.43
Lichinga|916|-13.31,35.24
Narsingdi|20|23.92,90.72
Zeytinburnu|6|40.99,28.90
Ostrava|917|49.83,18.28
Sfax|918|34.74,10.76
Zumpango|189|19.80,-99.10
Merkezefendi|858|37.81,29.04
Madison|534|43.07,-89.40
Bukhara|919|39.77,64.43
Wollongong|51|-34.42,150.89
Volta Redonda|43|-22.52,-44.10
St. Louis|616|38.63,-90.20
Poltava|920|49.59,34.55
Sumaré|14|-22.82,-47.27
Brāhmanbāria|77|23.97,91.11
Efon-Alaaye|661|7.66,4.92
Binjai|119|3.60,98.49
Pematangsiantar|119|2.96,99.07
Petrozavodsk|921|61.78,34.35
Enshi|10|30.30,109.48
Taganrog|290|47.24,38.91
Santa Teresa del Tuy|757|10.23,-66.66
Quảng Ngãi|922|15.12,108.79
Qarshi|923|38.86,65.79
Tanghe|44|32.69,112.83
San Francisco Coacalco|189|19.63,-99.10
Sincelejo|924|9.30,-75.39
Kasangati|185|0.44,32.60
Khomeynī Shahr|204|32.69,51.54
Kostroma|925|57.77,40.93
Imphal|926|24.81,93.94
Gagnoa|927|6.13,-5.95
Ulu Bedok|52|1.33,103.93
Bedok New Town|52|1.33,103.94
Owo|424|7.20,5.59
Suncheon|928|34.95,127.49
Fangchenggang|47|21.77,108.36
Komsomolsk-on-Amur|494|50.55,137.01
Abbottabad|62|34.15,73.21
Kaili|67|26.59,107.98
Hakodate|154|41.78,140.74
Yamoussoukro|929|6.82,-5.28
Bab Ezzouar|126|36.73,3.18
Strasbourg|930|48.58,7.75
Klein|131|30.05,-95.53
Saugor|148|23.84,78.74
Neihu|35|25.08,121.59
Tsu|869|34.73,136.52
Xingning|4|24.15,115.72
Linxia Chengguanzhen|72|35.60,103.21
Khmelnytskyi|931|49.42,26.98
Kushinagar|102|26.74,83.89
Saddiqabad|11|28.31,70.13
Loja|932|-3.99,-79.20
Tai Po|933|22.45,114.17
Isfara|934|40.13,70.63
Luena|935|-11.78,19.92
Taboão da Serra|14|-23.63,-46.79
Istaravshan|934|39.91,69.00
Turpan|75|42.95,89.18
Rourkela|267|22.22,84.86
Yao|107|34.62,135.60
Banī Suwayf|936|29.07,31.10
Imperatriz|343|-5.53,-47.49
Nagar Naluākot|20|24.16,90.77
Guantánamo|937|20.14,-75.21
Baguio|938|16.42,120.59
Ar Rayyān|939|25.29,51.42
Polokwane|940|-23.90,29.47
Ljubljana|941|46.05,14.51
Jalālābād|942|34.43,70.45
Deir ez-Zor|943|35.34,40.14
Gijón|944|43.54,-5.66
Santa Maria|217|-29.68,-53.81
Parnamirim|358|-5.92,-35.26
Hafar Al-Batin|259|28.43,45.97
Kakogawachō-honmachi|209|34.77,134.83
Quận Sáu|8|10.75,106.65
Mỹ Tho|945|10.36,106.36
Mito|946|36.35,140.45
Derby|30|52.92,-1.48
Petaẖ Tiqva|947|32.09,34.89
Dessie|627|11.13,39.63
Hạ Long|948|20.95,107.07
Gelsenkirchen|317|51.51,7.10
Longling County|48|24.59,98.69
Cherkasy|949|49.44,32.06
Malolos|607|14.84,120.81
Southampton|30|50.90,-1.40
Kapar|380|3.13,101.38
Çorum|950|40.55,34.95
Ghulja|75|43.92,81.32
Merlo|514|-34.67,-58.73
Yeosu|928|34.76,127.66
Durg|315|21.19,81.28
Fuling|1|29.71,107.39
Mokpo|928|34.81,126.39
Birgañj|951|27.02,84.88
Yoshkar-Ola|952|56.64,47.89
Russeifa|395|32.02,36.05
Banda Aceh|953|5.54,95.33
Shibīn al Kawm|954|30.55,31.01
Mirpur Khas|17|25.53,69.01
Sengkang New Town|52|1.39,103.89
Floridablanca|518|7.06,-73.09
Tokushima|955|34.07,134.57
Sterlitamak|293|53.64,55.95
Anantapur|177|14.68,77.61
Gyeongsan-si|598|35.82,128.74
Sohag|956|26.56,31.69
Nagaoka|393|37.45,138.85
Saint-Marc|957|19.11,-72.70
Governador Valadares|110|-18.85,-41.95
São Carlos|14|-22.02,-47.89
Bagerhat|214|22.66,89.79
Az-Zuhūr|400|31.27,32.26
Hà Tĩnh|958|18.34,105.91
Saskatoon|959|52.13,-106.67
Chengzhong|10|30.94,113.55
Djelfa|960|34.67,3.26
Chula Vista|79|32.64,-117.08
Shimonoseki|961|33.96,130.94
Toledo|346|41.66,-83.56
Ulanhot|85|46.08,122.08
Kibaha|962|-6.77,38.92
Hulan Ergi|22|47.20,123.63
Bordeaux|963|44.84,-0.58
Aachen|317|50.78,6.08
Gent|563|51.05,3.72
Gravataí|217|-29.94,-50.99
Cité Soleil|264|18.58,-72.34
Mantampay|419|8.17,124.22
Ratlām|148|23.33,75.04
Nogales|388|31.31,-110.94
El Daein|964|11.46,26.13
Donghai|4|22.95,115.64
Dezful|378|32.38,48.41
Gunsan|479|35.98,126.71
Mossoró|358|-5.19,-37.34
Macaé|43|-22.38,-41.78
Rānipet|64|12.92,79.33
Porto-Novo|965|6.50,2.60
Chernivtsi|966|48.29,25.93
Jersey City|914|40.73,-74.08
Manta|836|-0.95,-80.73
Reno|477|39.53,-119.81
Bégoua|786|4.45,18.53
Riobamba|967|-1.67,-78.66
Sivas|968|39.75,37.02
Dourados|351|-22.22,-54.81
Rondonópolis|495|-16.47,-54.64
Wolverhampton|30|52.59,-2.12
Huayin|12|34.57,110.07
Pasarkemis|114|-6.17,106.53
Fanling|969|22.49,114.14
Chiayi City|35|23.48,120.45
Dongtai|28|32.85,120.31
Fuchū|23|35.67,139.48
Jurong Town|52|1.33,103.72
Marāgheh|230|37.39,46.24
Marāgheh|132|35.83,59.63
Quilmes|514|-34.72,-58.25
Fukui-shi|970|36.06,136.22
Lal Bahadur Nagar|42|17.35,78.56
Mönchengladbach|317|51.19,6.44
Bagong Silang|93|14.78,121.04
Zhytomyr|971|50.26,28.68
Karamay|75|45.58,84.89
Arrah|183|25.56,84.66
Tongliao|85|43.61,122.27
Bariadi|972|-2.80,33.98
Antsirabe|973|-19.87,47.03
Chandler|188|33.31,-111.84
Yei|647|4.09,30.68
Tampere|974|61.50,23.79
Mahajanga|975|-15.72,46.32
Minato City|23|35.66,139.75
Fort Wayne|360|41.13,-85.13
Plymouth|30|50.37,-4.14
Nianbo|120|36.48,102.42
Skardu|976|35.30,75.63
Marawi City|252|8.00,124.28
Embu das Artes|14|-23.65,-46.85
Qo‘qon|880|40.53,70.94
Tacloban|977|11.24,125.00
Rishon LeTsiyyon|947|31.97,34.79
São José de Ribamar|343|-2.56,-44.06
Changle|27|36.71,118.83
Gajuwaka|177|17.70,83.22
Srīpur|20|24.20,90.47
Jining|85|41.03,113.11
Hiratsuka|81|35.33,139.34
Stoke-on-Trent|30|53.00,-2.19
Buffalo|31|42.89,-78.88
Verona|978|45.44,10.99
Ðà Lạt|979|11.95,108.44
San Salvador de Jujuy|980|-24.19,-65.29
Durham|347|35.99,-78.90
Etāwah|102|26.78,79.02
Gasteiz / Vitoria|790|42.85,-2.67
Rugao|28|32.37,120.58
Gómez Palacio|578|25.57,-103.50
St. Petersburg|322|27.77,-82.68
L'Hospitalet de Llobregat|182|41.36,2.10
Gdynia|605|54.52,18.53
Cilacap|179|-7.73,109.01
Irvine|79|33.67,-117.82
Kitchener|103|43.43,-80.51
Suicheng|28|33.90,117.93
Nada|97|19.52,109.58
Los Mochis|389|25.79,-109.00
Bratsk|491|56.13,101.61
Pachuca de Soto|981|20.12,-98.73
Chingola|453|-12.53,27.88
Sumy|982|50.92,34.80
Milton Keynes|30|52.04,-0.76
Indaiatuba|14|-23.09,-47.21
Laredo|131|27.51,-99.51
Juazeiro|111|-9.41,-40.50
Vila Flor|106|-8.98,13.31
Germiston|26|-26.21,28.16
Parakou|983|9.34,2.63
Isiro|984|2.77,27.62
Sari|985|36.56,53.06
Tarakan|986|3.31,117.59
Kenema|987|7.88,-11.19
Oaxaca|988|17.06,-96.73
Mossamedes|989|-15.20,12.15
Al Madīnah|242|30.96,47.27
Hobart|990|-42.88,147.33
Ikot Ekpene|660|5.18,7.71
Woodlands|52|1.44,103.79
Hanam|265|37.54,127.21
Mueang Nonthaburi|991|13.86,100.51
Muridke|11|31.80,74.26
Saint-Louis|992|16.02,-16.49
Batu Caves|380|3.24,101.68
Novo Hamburgo|217|-29.68,-51.13
Jurong West|52|1.35,103.72
Singkawang|445|0.91,108.98
Cox’s Bāzār|77|21.44,92.01
Cotia|14|-23.60,-46.92
Marg‘ilon|880|40.47,71.72
Ambarnath|13|19.20,73.17
Godomè|737|6.39,2.35
Naihāti|65|22.89,88.42
Braşov|993|45.65,25.61
Xuân Lộc|254|10.93,107.23
Richards Bay|87|-28.78,32.04
Qina|630|26.16,32.73
Bharatpur|94|27.22,77.49
Vantaa|460|60.29,25.04
Porto|994|41.15,-8.61
Kiel|995|54.32,10.13
El Fasher|996|13.63,25.35
Thiès Nones|851|14.78,-16.97
Suihua|22|46.65,126.97
Los Teques|757|10.35,-67.04
Santiago del Estero|997|-27.80,-64.26
Sétif|998|36.19,5.41
Begusarai|183|25.42,86.13
Borūjerd|824|33.90,48.75
Qarchak|41|35.43,51.58
Afyonkarahisar|999|38.76,30.54
İskenderun|714|36.59,36.17
Maracanaú|122|-3.88,-38.63
Ota|422|6.69,3.23
Thika|70|-1.03,37.07
San Fernando|607|15.03,120.68
Menongue|1000|-14.66,17.69
Jacareí|14|-23.31,-45.97
Jimma|638|7.67,36.83
Timişoara|1001|45.75,21.23
Santa Clara|1002|22.41,-79.97
Iwo|476|7.64,4.18
A Coruña|887|43.37,-8.40
Libertad|860|8.94,125.50
La Paz|1003|24.14,-110.31
Kelar|361|34.63,45.32
Niš|253|43.32,21.90
Singa|1004|13.15,33.93
San Bernardo|60|-33.59,-70.70
Sōka|243|35.84,139.80
Mzuzu|1005|-11.47,34.02
Navotas|93|14.67,120.95
Tiruvottiyūr|64|13.16,80.30
Burnaby|459|49.27,-122.95
Lubbock|131|33.58,-101.86
Thị Trấn Đông Triều|948|21.08,106.51
Yamagata|1006|38.23,140.37
Tehuacán|180|18.46,-97.40
Guarenas|757|10.47,-66.62
Laferrere|514|-34.75,-58.58
Montpellier|582|43.61,3.88
Jimeta|632|9.28,12.46
Częstochowa|901|50.80,19.12
Gāndhīdhām|45|23.08,70.13
Beibei|1|29.83,106.44
Insein|68|16.89,96.10
City of Westminster|30|51.50,-0.14
Gilbert|188|33.35,-111.79
Chemnitz|530|50.84,12.93
Paraná|1007|-31.73,-60.53
San Miguel|1008|13.48,-88.18
Shijie|4|23.10,113.79
Chitato|1009|-7.30,20.73
Orsk|531|51.23,58.49
Beykoz|6|41.14,29.09
Vanderbijlpark|26|-26.71,27.84
Coro|1010|11.41,-69.68
Americana|14|-22.74,-47.33
Hami|75|42.83,93.51
Gaborone|1011|-24.65,25.91
Al ‘Āshir min Ramaḑān|667|30.30,31.75
Mau|102|25.94,83.56
Puerto Montt|1012|-41.47,-72.94
Northampton|30|52.25,-0.88
Juliaca|1013|-15.50,-70.13
Fuji|396|35.17,138.68
Gyeongju|598|35.84,129.21
Águas Lindas de Goiás|208|-15.76,-48.28
Sinfra|1014|6.62,-5.91
Kaliakair|20|24.07,90.22
Syktyvkar|1015|61.66,50.82
Gorgān|1016|36.84,54.44
Nizhnevartovsk|877|60.93,76.55
Shahkot|11|31.57,73.49
Groningen|1017|53.22,6.57
Biratnagar|1018|26.46,87.27
Braunschweig|580|52.27,10.53
Valera|1019|9.32,-70.60
Sīkar|94|27.61,75.14
Bago|1020|17.34,96.48
Magdeburg|1021|52.13,11.63
Baruta|757|10.43,-66.88
Magé|43|-22.65,-43.04
Trabzon|1022|41.01,39.73
Tri-Cities|399|46.25,-119.20
Jessore|214|23.17,89.21
Manisa|1023|38.61,27.43
Arapiraca|311|-9.75,-36.66
Rivne|1024|50.62,26.24
Padangsidempuan|119|1.38,99.27
Probolinggo|95|-7.75,113.22
Sabzevar|132|36.21,57.68
Musaffah|169|24.36,54.48
Sasebo|702|33.17,129.73
Angarsk|491|52.56,103.91
Ramagundam|42|18.75,79.47
Hāpur|102|28.73,77.78
Chigasaki|81|35.34,139.40
Toli-Toli|731|1.04,120.82
Chōfu|23|35.66,139.55
Berbera|613|10.44,45.01
Jiyuan|44|35.09,112.59
Yamato|81|35.47,139.45
Man|1025|7.41,-7.55
Bahawalnagar|11|30.00,73.25
Novorossiysk|357|44.73,37.76
Tsukuba|946|36.08,140.12
Arica|1026|-18.48,-70.30
Peñalolén|60|-33.47,-70.53
Rio Verde|208|-17.80,-50.93
Laohekou|10|32.39,111.67
Hải Dương|116|20.94,106.33
Winston-Salem|347|36.10,-80.24
Farrukhābād|102|27.39,79.58
Matsumoto|751|36.23,137.97
Alappuzha|369|9.49,76.33
Itapevi|14|-23.55,-46.93
Katihar|183|25.54,87.57
Ciudad Ojeda|174|10.20,-71.31
Gucun|0|31.35,121.39
Glendale|188|33.54,-112.19
Xiulin|10|29.72,112.40
Navegantes|541|-12.59,13.39
Itaboraí|43|-22.74,-42.86
Klang|380|3.04,101.44
Golestān|41|35.52,51.18
Khimki|1027|55.90,37.43
Horlivka|354|48.30,38.02
Nacala|404|-14.56,40.69
Xiantao|10|30.37,113.44
Nalchik|1028|43.50,43.62
Hachinohe|882|40.50,141.50
Sete Lagoas|110|-19.47,-44.25
Osan|265|37.15,127.07
Lille|1029|50.63,3.06
Neyagawa|107|34.77,135.63
Ormoc|977|11.01,124.61
Cabo Frio|43|-22.89,-42.03
Magdalena Contreras|15|19.33,-99.21
Nāgarpur|20|24.06,89.88
Kasulu|1030|-4.58,30.10
Ngaoundéré|1031|7.33,13.58
Ivano-Frankivsk|1032|48.92,24.71
Balıkesir|1033|39.65,27.89
Temuco|1034|-38.74,-72.60
Norfolk|644|36.85,-76.29
Krefeld|317|51.34,6.55
Halle (Saale)|1021|51.48,11.98
Sri Ganganagar|94|29.92,73.87
Marília|14|-22.21,-49.95
Amarapura|270|21.91,96.05
Kilamba|106|-8.85,13.28
Āmol|985|36.47,52.35
Freiburg|497|48.00,7.85
Batangas|345|13.76,121.06
Al Jubayl|259|27.02,49.62
Tŏkch’ŏn|659|39.75,126.26
Oldham|30|53.54,-2.12
Pathein|1035|16.78,94.73
Hialeah|322|25.86,-80.28
Kunri|17|25.18,69.57
Sylhet|1036|24.90,91.87
Paarl|61|-33.73,18.98
Garland|131|32.91,-96.64
Podgorica|1037|42.44,19.26
Scottsdale|188|33.51,-111.90
Hortolândia|14|-22.86,-47.22
Irving|131|32.81,-96.95
Centurion|26|-25.86,28.19
Qingzhou|27|36.70,118.48
Pākdasht|41|35.48,51.68
Kajang|380|2.99,101.79
Eindhoven|1038|51.44,5.48
Boise|1039|43.61,-116.20
Batumi|1040|41.64,41.63
Rewa|148|24.53,81.29
Yakutsk|1041|62.03,129.72
Bole|75|44.89,82.07
Muzaffargarh|11|30.07,71.19
Chesapeake|644|36.82,-76.27
Uluberiya|65|22.48,88.10
Ipatinga|110|-19.47,-42.54
Dali|48|25.58,100.21
Najafābād|204|32.63,51.37
Thành Phố Bà Rịa|8|10.50,107.17
Georgetown|1042|6.80,-58.16
Xiangxiang|92|27.73,112.53
Kismayo|1043|-0.36,42.55
North Las Vegas|477|36.20,-115.12
Elche|382|38.26,-0.70
Presidente Prudente|14|-22.13,-51.39
Sivakasi|64|9.45,77.80
Kindu|1044|-2.94,25.92
Digri|17|25.16,69.11
Nizhnekamsk|261|55.64,51.82
Karur|64|10.96,78.08
Lubuklinggau|170|-3.29,102.86
Craiova|1045|44.32,23.80
Rāichūr|33|16.21,77.36
Pallāvaram|64|12.97,80.15
Danlí|1046|14.03,-86.58
Yongkang|35|23.02,120.26
Bo|1047|7.96,-11.74
Granada|444|37.19,-3.61
Ooty|64|11.41,76.70
Saga|1048|33.23,130.30
Magugpo Poblacion|165|7.45,125.80
Dzerzhinsk|257|56.24,43.46
Pemba|1049|-12.97,40.52
Geoje|316|34.81,128.71
Teluk Intan|410|4.02,101.02
Singida|1050|-4.82,34.74
Kigoma|1030|-4.88,29.63
Colombo|156|-25.29,-49.22
Fremont|79|37.55,-121.99
Viamão|217|-30.08,-51.02
Jiayuguan|72|39.81,98.29
Abadan|378|30.34,48.30
Taytay|345|14.56,121.13
Phổ Yên|685|21.42,105.89
Neuquén|1051|-38.95,-68.06
Divinópolis|110|-20.14,-44.89
Türkmenabat|1052|39.07,63.58
Sơn Tây|34|21.14,105.51
Ninh Hòa|521|12.49,109.12
Pasir Mas|528|6.05,102.14
Purwokerto|179|-7.42,109.23
José C. Paz|514|-34.52,-58.77
Marka|1053|1.72,44.77
Pāli|94|25.77,73.32
Ḩalwān|24|29.84,31.30
Atani|202|6.01,6.75
Mariupol|354|47.10,37.54
Bnei Brak|665|32.08,34.83
Huanren|29|41.26,125.37
Changzheng|0|31.24,121.37
Kasukabe|243|35.98,139.75
Paris 15 Vaugirard|141|48.84,2.30
Windsor|103|42.30,-83.02
Hosūr|64|12.74,77.83
Spokane|399|47.66,-117.43
Tripoli|1054|34.43,35.84
Longueuil|173|45.52,-73.47
Ordu|1055|40.98,37.89
San Fernando de Apure|1056|7.89,-67.47
Croix-des-Bouquets|264|18.58,-72.23
Lucena|345|13.93,121.62
Yishun New Town|52|1.43,103.83
Vizianagaram|177|18.12,83.41
Ashdod|1057|31.79,34.65
Jinchang|72|38.50,102.19
Phan Thiết|979|10.93,108.10
Şabyā|1058|17.15,42.63
Netanya|947|32.33,34.86
Ciudad Lineal|89|40.45,-3.65
Meycauayan|607|14.74,120.96
Bexley|30|51.44,0.15
Aliayabiagba|7|6.45,3.33
Nassau|1059|25.06,-77.34
San Lorenzo|1060|-25.34,-57.51
Rennes|1061|48.11,-1.67
Mohammedia|82|33.69,-7.38
Guatire|757|10.47,-66.54
Tanjung Pinang|1062|0.92,104.46
Baton Rouge|760|30.44,-91.19
Criciúma|456|-28.68,-49.37
Sosnowiec|901|50.29,19.10
Turkistan|1063|43.29,68.26
Klerksdorp|746|-26.85,26.67
Staryy Oskol|794|51.30,37.85
Ageo|243|35.97,139.61
Gusau|1064|12.17,6.66
Kamyanske|329|48.52,34.61
Radom|178|51.40,21.15
Paya Terubong|1065|5.37,100.28
Richmond|644|37.55,-77.46
Chang-hua|35|24.07,120.56
Changhua|35|24.07,120.55
Điện Bàn|250|15.89,108.25
Takarazuka|209|34.80,135.36
Nzérékoré|1066|7.76,-8.82
Regina|959|50.45,-104.62
Cà Mau|1067|9.18,105.15
Shrīrāmpur|65|22.75,88.34
Pangkalpinang|1068|-2.13,106.11
Huanggang|4|23.68,117.00
Quthbullapur|42|17.50,78.46
Mubi|632|10.27,13.27
Varāmīn|41|35.32,51.65
Batu|95|-7.87,112.53
Somerset West|61|-34.08,18.82
Luton|30|51.88,-0.42
Ternopil|1069|49.55,25.59
Bitung|634|1.44,125.13
Mymensingh|1070|24.76,90.41
Blagoveshchensk|1071|50.28,127.53
Nadiād|45|22.69,72.86
Kumba|1072|4.64,9.45
Košice|1073|48.71,21.26
Kremenchuk|920|49.06,33.40
Jingling|10|30.65,113.10
Nāgercoil|64|8.18,77.43
Sucre|1074|-19.03,-65.26
Mutare|1075|-18.97,32.67
Ōta|749|36.30,139.37
Puerto Vallarta|219|20.62,-105.23
Minamirinkan|81|35.50,139.44
Cork|1076|51.90,-8.47
Atsugi|81|35.44,139.37
Heihe|22|50.24,127.49
Mango|238|22.83,86.22
Sinop|495|-11.86,-55.50
Paramaribo|1077|5.87,-55.17
Klungkung|450|-8.53,115.40
Narayanganj|20|23.61,90.50
Valencia|419|7.91,125.09
Tongchuanshi|12|35.07,109.08
Concepción|1078|-36.83,-73.05
Ramadi|1079|33.42,43.31
Paradise|477|36.10,-115.15
Tacoma|399|47.25,-122.44
Mainz|1080|49.98,8.28
Velikiy Novgorod|1081|58.52,31.27
Sungai Buloh|380|3.21,101.56
Puerto Princesa|1082|9.74,118.74
Palhoça|456|-27.65,-48.67
Xintai|27|35.90,117.75
El Tigre|386|8.89,-64.25
Haeju|1083|38.04,125.71
Formosa|1084|-26.18,-58.17
Ikire|476|7.37,4.19
Jiexiu|56|37.02,111.91
La Ceiba|1085|15.76,-86.78
Tilburg|1038|51.56,5.09
Ba Dinh|34|21.04,105.84
Murwāra|148|23.84,80.39
Moshi|1086|-3.35,37.33
Kanchipuram|64|12.84,79.70
Sousse|1087|35.83,10.64
Tuluá|123|4.08,-76.20
Soyo|1088|-6.13,12.37
Sóc Trăng|212|9.60,105.97
Kankan|1089|10.39,-9.31
Shakhty|290|47.72,40.22
Mbarara|1090|-0.60,30.65
Luziânia|208|-16.25,-47.95
Olongapo|607|14.83,120.28
Ibarra|1091|0.35,-78.12
Banja Luka|1092|44.78,17.21
Neyshābūr|132|36.21,58.80
Sāveh|590|35.02,50.36
Wuxue|10|29.85,115.55
Chí Linh|116|21.07,106.32
Campeche|1093|19.84,-90.52
Quận Ba|8|10.77,106.69
Singrauli|148|24.20,82.68
Mirzāpur|102|25.14,82.57
Oviedo|944|43.36,-5.84
Bandar Seri Alam|367|1.50,103.88
Sorong|1094|-0.88,131.26
Messina|471|38.19,15.55
Dehiwala-Mount Lavinia|473|6.84,79.87
Kropyvnytskyi|1095|48.51,32.27
Kharagpur|65|22.34,87.33
Kabinda|1096|-6.14,24.48
Jacobabad|17|28.28,68.44
Tunduma|1097|-9.30,32.77
Binangonan|345|14.46,121.19
Oberhausen|317|51.48,6.86
Chon Buri|1098|13.36,100.98
Santa Luzia|110|-19.77,-43.85
Prokop’yevsk|537|53.92,86.72
Samambaia|137|-15.88,-48.10
Erfurt|1099|50.98,11.04
Esmeraldas|1100|0.96,-79.65
Terrassa|182|41.57,2.02
Barking|30|51.53,0.08
Wuhai|85|39.68,106.82
Valparaíso de Goiás|208|-16.07,-47.98
Khuzdar|201|27.81,66.61
Koutiala|783|12.39,-5.47
Eluru|177|16.71,81.10
San Pedro de Macorís|1101|18.45,-69.31
Galaţi|1102|45.44,28.05
Badalona|182|41.45,2.25
Mokotów|178|52.19,21.03
Taiping|410|4.85,100.73
Yintai|12|35.12,109.10
Yamuna Nagar|232|30.13,77.28
Cabo de Santo Agostinho|187|-8.29,-35.03
Buenavista|189|19.61,-99.17
Gilgit|976|35.92,74.31
Rybinsk|499|58.05,38.84
Santa Rosa|345|14.31,121.11
Sobral|122|-3.69,-40.35
Trondheim|1103|63.43,10.40
Raurkela Industrial Township|267|22.20,84.86
Porlamar|1104|10.96,-63.87
San Bernardino|79|34.11,-117.29
Ciudad Acuña|421|29.32,-100.95
Oulu|1105|65.01,25.47
Bidar|33|17.91,77.52
Lutsk|1106|50.76,25.35
San Cristóbal de las Casas|503|16.73,-92.64
Zelenograd|19|55.98,37.18
Archway|30|51.57,-0.13
Wangsa Maju|223|3.20,101.74
Salt Lake City|1107|40.76,-111.89
Biysk|485|52.53,85.20
Novi Sad|1108|45.25,19.84
Jiutepec|805|18.88,-99.18
Longgang|4|22.72,114.26
Monclova|421|26.91,-101.42
Tân An|1109|10.54,106.41
Ma On Shan|596|22.41,114.24
Commonwealth|93|14.70,121.08
Huntsville|1110|34.73,-86.59
Ziguinchor|1111|12.57,-16.27
Passo Fundo|217|-28.26,-52.41
Kŭlob|1112|37.91,69.78
Citeureup|114|-6.49,106.88
Sa Dec|945|10.29,105.76
Kure|274|34.23,132.57
Shagamu|422|6.85,3.65
Linz|1113|48.31,14.29
Khouribga|1114|32.88,-6.91
Yingtan|127|28.23,117.00
Des Moines|1115|41.60,-93.61
Çiğli|100|38.50,27.07
Marcory|46|5.31,-3.99
Gojra|11|31.15,72.68
Cartagena|621|37.60,-0.98
Quevedo|1116|-1.03,-79.46
Oakville|103|43.45,-79.68
Pasuruan|95|-7.65,112.91
Naz̧arābād|225|35.95,50.61
Munger|183|25.37,86.47
Xilin Hot|85|43.97,116.03
Jerez de la Frontera|444|36.69,-6.14
El Jadida|82|33.26,-8.51
Zitong|1|30.18,105.83
Loa Janan|366|-0.58,117.10
Târgu Mureş|1117|46.54,24.56
Fontana|79|34.09,-117.44
Rancagua|1118|-34.17,-70.74
Zhubei|35|24.84,121.01
Mallawī|911|27.73,30.84
Cape Coast|1119|5.11,-1.25
Bukit Mertajam|1065|5.36,100.47
Lipa City|345|13.94,121.16
Lanús|514|-34.71,-58.39
Lübeck|995|53.87,10.69
Chāndpur|77|23.23,90.65
Luojiang|2|31.30,104.50
Sepang|380|2.69,101.75
Cobán|1120|15.47,-90.37
Maricá|43|-22.92,-42.82
Cao Lãnh|945|10.46,105.63
Isesaki|749|36.32,139.20
Sabadell|182|41.54,2.11
Nandyāl|177|15.48,78.48
Santa Cruz de Tenerife|739|28.47,-16.25
Panchkula|232|30.69,76.85
Modesto|79|37.64,-121.00
Panabo|165|7.31,125.68
Lijiang|48|26.87,100.22
Konibodom|934|40.29,70.43
Hailar|85|49.20,119.70
Kabankalan|620|9.98,122.81
Burhānpur|148|21.31,76.23
Abha|734|18.22,42.51
Ternate|1121|0.79,127.38
Burgas|1122|42.51,27.47
Pskov|1123|57.82,28.33
Morvi|45|22.82,70.84
Daliang|4|22.84,113.25
Quilicura|60|-33.37,-70.71
Beni Mellal|1114|32.34,-6.35
Ashuganj City|77|24.04,91.01
Sidi Bel Abbes|1124|35.19,-0.63
Arroyo Naranjo|140|23.04,-82.38
Kostanay|1125|53.21,63.62
Richmond|459|49.17,-123.14
Rochester|31|43.15,-77.62
Banjar|114|-7.20,107.43
Novi Beograd|253|44.81,20.42
Kanggye|1126|40.97,126.59
Chungju|368|36.98,127.93
Anand|45|22.55,72.96
São Leopoldo|217|-29.76,-51.15
Bade|35|24.93,121.28
Oruro|1127|-17.97,-67.09
Bachuan|1|29.85,106.05
La Romana|1128|18.42,-68.97
Araçatuba|14|-21.21,-50.43
Shashamane|638|7.20,38.60
Hangu|9|39.25,117.79
Ongole|177|15.50,80.04
Pamplona|1129|42.82,-1.64
Gangneung|814|37.75,128.87
Portsmouth|30|50.80,-1.09
Gandajika|1096|-6.75,23.95
Gunan|1|29.02,106.65
Phan Rang-Tháp Chàm|521|11.56,108.99
Ciputat|114|-6.24,106.70
Arlington|644|38.88,-77.10
Bishoftu|638|8.75,38.98
Nishi-Tokyo-shi|23|35.73,139.54
Changam-ch’on|536|40.61,128.78
Bila Tserkva|1130|49.80,30.12
Oxnard|79|34.20,-119.18
Ciampea|114|-6.55,106.70
Hurghada|1131|27.26,33.81
Móstoles|89|40.32,-3.86
Columbus|584|32.46,-84.99
Dosquebradas|625|4.84,-75.67
Toledo|333|10.38,123.64
Turku|1132|60.45,22.27
Worcester|466|42.26,-71.80
Pagadian|320|7.83,123.44
San Felipe|1133|10.34,-68.74
Dinajpur|312|25.63,88.64
Hosapete|33|15.27,76.39
Việt Yên|648|21.27,106.13
Ifakara|623|-8.13,36.68
Sumbe|1134|-11.21,13.84
Ségou|1135|13.44,-6.26
Kon Tum|922|14.35,108.01
Latacunga|1136|-0.93,-78.62
Nāngloi Jāt|18|28.68,77.07
Kishiwada|107|34.47,135.37
Yunjinghong|48|22.01,100.80
Mdantsane|305|-32.93,27.78
Bobruysk|776|53.15,29.21
Gorontalo|1137|0.54,123.06
Qā’em Shahr|985|36.47,52.87
Shikarpur|17|27.96,68.64
Gongheyong|4|22.76,113.79
Dhangaḍhi̇̄|1138|28.70,80.59
Nanchuan|1|29.15,107.10
Córdoba|670|18.88,-96.93
Bishan|1|29.59,106.22
Biskra|1139|34.85,5.73
Xizhi|76|25.07,121.66
Yanghang|0|31.37,121.44
Gaoping|2|30.78,106.10
Trieste|1140|45.65,13.78
Mpanda|1141|-6.34,31.07
Moreno Valley|79|33.94,-117.23
Secunderabad|42|17.50,78.54
Punggol|52|1.41,103.91
Sodo|1142|6.86,37.76
Nossa Senhora do Socorro|455|-10.86,-37.13
Zliten|772|32.47,14.57
Padua|978|45.41,11.89
Karnaphuli|77|22.69,92.23
Las Tunas|1143|20.96,-76.95
Matsue|1144|35.48,133.05
Bayamón|1145|18.40,-66.16
Gimpo-si|265|37.62,126.71
Lauro de Freitas|111|-12.89,-38.33
Deoghar|238|24.49,86.70
Fianarantsoa|1146|-21.45,47.09
Atsiaman|155|5.70,-0.33
Bandundu Province|586|-3.32,17.38
Osmaniye|1147|37.07,36.25
Bābol|985|36.55,52.68
Cabo San Lucas|1003|22.89,-109.91
Little Rock|1148|34.75,-92.29
Çorlu|1149|41.16,27.80
Madiun|95|-7.63,111.52
Iringa|1150|-7.77,35.70
Debrecen|1151|47.53,21.62
Chāpra|183|25.78,84.75
Motijheel|20|23.73,90.42
Barishal|1152|22.70,90.37
Richmond Hill|103|43.87,-79.44
Fayetteville|347|35.05,-78.88
Al Khums|1153|32.65,14.26
Huntington Beach|79|33.66,-118.00
Koronadal|291|6.50,124.85
Geneva|1154|46.20,6.15
Tallahassee|322|30.44,-84.28
Swindon|30|51.56,-1.78
Njeru|185|0.44,33.18
Rengasdengklok|114|-6.16,107.30
Rio Claro|14|-22.41,-47.56
Cajamarca|1155|-7.16,-78.50
Townsville|105|-19.27,146.81
Thanh Khê|250|16.07,108.19
La Pintana|60|-33.58,-70.63
Daşoguz|1156|41.84,59.97
Yonkers|31|40.93,-73.90
Nawābganj|409|24.59,88.27
Glendale|79|34.14,-118.26
Dadu|17|26.73,67.78
Arba Minch|1142|6.03,37.55
Petropavl|1157|54.87,69.15
Lhokseumawe|953|5.18,97.15
Cypress|131|29.97,-95.70
Khandwa|148|21.82,76.35
Aurora|113|41.76,-88.32
Puri|267|19.80,85.82
Morena|148|26.50,78.00
Nicosia|1158|35.17,33.35
Brescia|235|45.54,10.21
Nasimshahr|41|35.57,51.16
Ugep|555|5.81,8.08
Kamina|1159|-8.74,25.00
Yanbu|247|24.09,38.06
Nagareyama|327|35.86,139.90
Charleroi|1160|50.41,4.44
Lạng Sơn|1161|21.85,106.76
Talhar|17|24.88,68.81
Nyingchi|365|29.65,94.36
Yuen Long San Hui|907|22.43,114.03
Yuen Long|907|22.45,114.03
Sumedang|114|-6.86,107.92
Gyānpur|102|25.33,82.47
Az Zāwīyah|1162|32.76,12.73
Salé Al Jadida|186|34.00,-6.74
Bandar Utama|223|3.15,101.61
Bukit Jalil|223|3.05,101.68
Chakwama|1163|11.56,9.66
Qadirpur Ran|11|30.29,71.67
Dajal|11|29.56,70.38
El Dibir|1164|11.77,51.22
Beiliu|47|22.71,110.35
Sirjan|522|29.45,55.68
Iquique|1165|-20.21,-70.15
Thuận Thanh|648|21.05,106.08
Balakovo|374|52.03,47.80
Armavir|357|45.00,41.11
Jaraguá do Sul|456|-26.49,-49.07
Yachiyo|327|35.74,140.12
Saidpur|312|25.78,88.89
Quận Bốn|8|10.77,106.71
Arīsh|1166|31.13,33.80
Rawang|380|3.32,101.58
Dudley|30|52.50,-2.08
Mushin|7|6.53,3.35
Yuzhno-Sakhalinsk|1167|46.95,142.74
Hagen|317|51.36,7.47
Salatiga|179|-7.33,110.49
Rio Grande|217|-32.03,-52.10
Guacara|190|10.23,-67.88
Khūy|523|38.55,44.95
Gliwice|901|50.30,18.68
Changji|75|44.01,87.30
Kodaira|23|35.73,139.49
Plano Piloto|137|-15.79,-47.88
Amarillo|131|35.22,-101.83
Bulandshahr|102|28.40,77.86
Lusail|1168|25.42,51.51
Aberdeen|489|57.14,-2.10
Taranto|854|40.46,17.25
Capiatá|1060|-25.36,-57.45
Zango|106|-9.01,13.38
Duyun|67|26.27,107.52
Naivasha|526|-0.71,36.43
Kaiyuan|48|23.70,103.30
Cachoeiro de Itapemirim|574|-20.85,-41.11
Rzeszów|1169|50.04,22.00
Lengshuijiang|92|27.69,111.43
Rostock|1170|54.09,12.14
Parma|721|44.80,10.33
Sibu|707|2.30,111.82
Arnavutköy|6|41.18,28.74
Itami|209|34.78,135.40
Mentougou|3|39.94,116.09
Bhind|148|26.57,78.79
Akron|346|41.08,-81.52
Talca|1171|-35.42,-71.65
Kassel|469|51.32,9.50
Ciudad Madero|516|22.25,-97.84
Sawangan|114|-6.40,106.77
Gemena|1172|3.26,19.77
Bhālswa Jahangirpur|18|28.74,77.17
Lushui|48|25.82,98.86
Bīrjand|1173|32.87,59.22
Toruń|821|53.01,18.60
Almería|444|36.84,-2.46
Jijiang|1|29.29,106.25
Ahmadpur East|11|29.14,71.26
Huánuco|1174|-9.93,-76.24
Higashihiroshima|274|34.41,132.74
İzmit|915|40.76,29.93
Reims|930|49.27,4.03
Hanfeng|1|31.17,108.40
Vancouver|399|45.64,-122.66
Birmingham|1110|33.52,-86.80
Itabuna|111|-14.79,-39.28
Laayoune|1175|27.14,-13.19
Khammam|42|17.25,80.14
Middelburg|747|-25.78,29.46
Icheon-si|265|37.28,127.44
Khirdalan|1176|40.45,49.76
Phra Pradaeng|733|13.66,100.53
Moundou|1177|8.57,16.08
Sambhal|102|28.58,78.57
Bhiwāni|232|28.79,76.14
Engels|374|51.48,46.11
Ciudad Lázaro Cárdenas|416|17.96,-102.20
Mocuba|781|-16.84,36.99
Hetauda|226|27.43,85.03
Durrës|1178|41.32,19.45
Fengcheng|29|40.45,124.07
Suzuka|869|34.88,136.58
Hub|201|25.03,66.89
La Plata|514|-34.92,-57.95
Janakpur|951|26.73,85.93
Panvel|13|18.99,73.11
Peicheng|28|34.74,116.92
Maharagama|473|6.85,79.93
Montgomery|1110|32.37,-86.30
Liège|1160|50.63,5.57
Kumagaya|243|36.13,139.39
Guri-si|265|37.60,127.14
Ambāla|232|30.36,76.80
Grand Rapids|475|42.96,-85.67
Prato|756|43.88,11.10
Kumarapalayam|64|11.44,77.71
Butwāl|1179|27.69,83.45
Dhirkot|426|34.04,73.58
Kayes|1180|14.45,-11.44
Bontang|366|0.13,117.49
Kafr ash Shaykh|1181|31.11,30.94
Tébessa|1182|35.40,8.12
Kuala Kubu Baharu|380|3.56,101.66
Karuri|600|-1.18,36.76
Karuri|1183|-0.70,37.18
Manéah|1184|9.73,-13.42
Severodvinsk|782|64.56,39.83
Matuga|1185|-4.17,39.57
Düzce|1186|40.84,31.16
Nnewi|202|6.02,6.92
Yamaguchi|961|34.18,131.47
Alcalá de Henares|89|40.48,-3.36
Başakşehir|6|41.11,28.79
Ezhou|10|30.40,114.83
Zhengding|49|38.15,114.57
Būkān|523|36.52,46.21
Braga|1187|41.55,-8.42
Garhi Khairo|17|28.06,67.98
Luanshya|453|-13.14,28.42
Padalarang|114|-6.84,107.47
Bang Khae|58|13.69,100.41
Bago City|620|10.53,122.83
Yongchuan|1|29.35,105.89
Uji|222|34.89,135.80
Machilīpatnam|177|16.19,81.14
Hepu|47|21.66,109.20
Aihui|22|49.98,127.48
Hyesan|1188|41.40,128.18
Bayamo|1189|20.37,-76.64
Kielce|1190|50.87,20.63
Pār Naogaon|409|24.80,88.95
Fuding|66|27.33,120.21
Castanhal|215|-1.29,-47.93
Zabrze|901|50.32,18.79
Hamilton|1191|-37.78,175.28
Bojnūrd|1192|37.47,57.33
Surulere|7|6.50,3.36
Humen|4|22.82,113.67
H̱olon|665|32.01,34.78
Benfica|106|-8.94,13.16
Hat Yai|1193|7.01,100.48
Haicheng|29|40.85,122.75
Curug|159|-6.27,106.56
Barrancabermeja|518|7.07,-73.85
Zlatoust|272|55.17,59.65
Mukono|185|0.35,32.76
Angren|1194|41.02,70.14
Ciudad del Carmen|1093|18.65,-91.83
Khairpur Mir’s|17|27.53,68.76
Khujand|934|40.28,69.62
Peoria|188|33.58,-112.24
Ashaiman|155|5.70,-0.03
Tanjungbalai|119|2.97,99.80
Providence|1195|41.82,-71.41
Mahesāna|45|23.60,72.38
Knoxville|441|35.96,-83.92
Rangel|106|-8.83,13.26
Fuenlabrada|89|40.28,-3.79
Hino|23|35.67,139.40
Jhelum|11|32.93,73.73
Mahbūbnagar|42|16.74,77.99
Beipiao|29|41.79,120.78
Pak Kret|991|13.91,100.50
Cẩm Phả|948|21.01,107.27
Al Fallūjah|1079|33.35,43.79
Jinshanlu|75|47.85,88.13
Ise-Ekiti|661|7.46,5.42
Nova Friburgo|43|-22.28,-42.53
Guarapuava|156|-25.39,-51.47
Kofu|1196|35.67,138.57
Numazu|396|35.10,138.87
Santa Bárbara d'Oeste|14|-22.75,-47.41
Jōetsu|393|37.15,138.24
Planaltina|137|-15.62,-47.65
Sunrise Manor|477|36.21,-115.07
Sambalpur|267|21.47,83.98
Syzran|283|53.16,48.47
Danshui|76|25.17,121.44
Bytom|901|50.35,18.93
Mwene-Ditu|1096|-7.01,23.45
Ilhéus|111|-14.80,-39.03
Panalanoy|977|11.25,125.01
Guixi|1|30.33,107.35
Odawara|81|35.26,139.16
Labuan Bajo|619|-8.50,119.89
Anjō|129|34.96,137.08
George|61|-33.96,22.46
Tottori-shi|1197|35.50,134.23
Leganés|89|40.33,-3.76
Acarigua|1198|9.55,-69.20
Hosa’ina|1199|7.55,37.85
Sai Mai|58|13.92,100.65
Yawnghwe|1200|20.66,96.93
Mabalacat City|607|15.22,120.57
Riohacha|1201|11.54,-72.91
Laizhou|27|37.18,119.94
Pilsen|1202|49.75,13.38
Grand Prairie|131|32.75,-97.00
Sorsogon|1203|12.97,123.99
Ait Melloul|436|30.34,-9.50
Sutton|30|51.35,-0.20
Shreveport|760|32.53,-93.75
Choa Chu Kang New Town|52|1.38,103.75
Getafe|89|40.31,-3.73
Quận Năm|8|10.76,106.67
Bhusawal|13|21.04,75.79
Alvorada|217|-30.00,-51.08
Chilpancingo|462|17.55,-99.50
Pinar del Río|1204|22.42,-83.70
Huixing|1|29.68,106.61
Kırıkkale|1205|39.85,33.51
Burlington|103|43.39,-79.84
Pābna|409|24.01,89.24
Brownsville|131|25.90,-97.50
Changyuan|1|29.40,105.59
Cienfuegos|1206|22.15,-80.45
Beersheba|1057|31.25,34.79
Dixinn|158|9.55,-13.67
El Oued|1207|33.36,6.86
Overland Park|719|38.98,-94.67
Raebareli|102|26.23,81.23
Shangri-La|48|27.83,99.71
Newport News|644|36.98,-76.43
Yangcheng|1|30.00,106.26
Mopti|1208|14.48,-4.18
Khuraybat as Sūq|251|31.88,35.92
Zawiya|1162|32.75,12.73
Zamora de Hidalgo|416|19.98,-102.29
Haridwar|571|29.95,78.16
Ad-Damazin|1209|11.79,34.36
Dunhuang|72|40.17,94.68
Jing’an|4|22.21,113.29
Le Havre|1210|49.49,0.11
Phusro|238|23.76,86.01
Donostia / San Sebastián|790|43.31,-1.97
Poza Rica de Hidalgo|670|20.53,-97.46
Bilbeis|667|30.42,31.56
Roxas City|620|11.59,122.75
Paris 20 Ménilmontant|141|48.86,2.40
Kütahya|1211|39.42,29.98
Palopo|220|-2.99,120.20
Potsdam|1212|52.40,13.07
Modena|721|44.65,10.93
Bolu|1213|40.74,31.61
Sopāra|13|19.42,72.80
Toyokawa|129|34.82,137.40
Adoni|177|15.63,77.27
Izumi|107|34.48,135.43
Santa Anita - Los Ficus|1214|-12.05,-76.97
Paltan|20|23.74,90.41
Al Qāmishlī|678|37.05,41.23
Abakan|1215|53.72,91.43
Pemalang|179|-6.89,109.38
Breda|1038|51.59,4.78
Langsa|953|4.47,97.97
Vĩnh Châu|212|9.32,105.98
Baishan|50|41.94,126.42
Sūjāngarh|94|27.70,74.47
Linhares|574|-19.39,-40.07
Castelló de la Plana|382|39.99,-0.05
Tachikawa|23|35.71,139.42
Cergy-Pontoise|141|49.04,2.08
Unaizah|415|26.10,44.00
Mobile|1110|30.69,-88.04
St Helens|30|53.45,-2.73
Fort Lauderdale|322|26.12,-80.14
Lembang|114|-6.81,107.62
Paris 18 Buttes-Montmartre|141|48.89,2.34
Oradea|1216|47.05,21.92
Araguaína|864|-7.19,-48.21
Saarbrücken|1217|49.23,7.01
Bunda|1218|-2.02,33.87
Skikda|1219|36.88,6.91
Tirmiz|1220|37.22,67.28
Singosari|95|-7.89,112.67
Porto Seguro|111|-16.45,-39.06
Cúa|757|10.16,-66.88
Sirsa|232|29.53,75.03
Kamensk-Ural’skiy|216|56.41,61.93
Reggio Calabria|1221|38.11,15.66
Dinapur Nizamat|183|25.64,85.05
Santa Clarita|79|34.39,-118.54
Carletonville|26|-26.36,27.40
Dubréka|1184|9.79,-13.52
Metro|300|-5.11,105.31
Banhā|263|30.46,31.18
Bahraigh|102|27.57,81.59
Ash Shaţrah|538|31.41,46.17
Tsing Yi Town|819|22.35,114.10
Monywa|787|22.11,95.14
Dessalines|957|19.26,-72.52
Mwala|1222|-1.35,37.45
Kāraikkudi|64|10.07,78.77
Araure|1198|9.58,-69.24
Barra Mansa|43|-22.54,-44.17
Sultan Pur Majra|18|28.69,77.08
Zhenping|44|33.03,112.23
Anda|22|46.45,125.30
Paris 13 Gobelins|141|48.83,2.36
Petropavlovsk-Kamchatsky|1223|53.06,158.63
Wādī as Sīr|251|31.95,35.82
Fardīs|41|35.76,51.00
Chattanooga|441|35.05,-85.31
Guna|148|24.65,77.31
Odense|1224|55.40,10.39
Sacaba|377|-17.40,-66.04
Quetzaltenango|1225|14.84,-91.52
Gongzhuling|50|43.50,124.82
Chandannagar|65|22.86,88.37
Baharampur|65|24.10,88.25
Ploieşti|1226|44.95,26.02
Berazategui|514|-34.77,-58.21
Shahuwadi|13|16.91,73.95
Madanapalle|177|13.55,78.50
Tangail|20|24.25,89.92
Shulin|76|24.99,121.42
Edirne|1227|41.68,26.56
Nepean|103|45.34,-75.72
Pingwu County|2|32.41,104.53
Kyaukpyu|1228|19.43,93.55
Phúc Yên|695|21.24,105.70
Shivpuri|148|25.42,77.66
Yangju|265|37.83,127.06
Praga Południe|178|52.24,21.09
Kasama|1229|-10.21,31.18
Surendranagar|45|22.73,71.65
Obuase|118|6.20,-1.67
Ibirité|110|-20.02,-44.06
Legaspi|1203|13.14,123.74
Phú Quốc|633|10.29,104.01
Podolsk|1027|55.42,37.55
Purwakarta|114|-6.56,107.44
Jizzax|1230|40.13,67.83
Ferraz de Vasconcelos|14|-23.54,-46.37
Ila Orangun|476|8.02,4.90
Thị Trấn Đại Từ|685|21.63,105.64
Neyveli|64|11.61,79.50
Angra dos Reis|43|-23.01,-44.32
Qianjiang|10|30.42,112.89
Hamm|317|51.68,7.82
Si Racha|1098|13.17,100.93
Tiaret|1231|35.37,1.32
La Rioja|1232|-29.41,-66.86
Silchar|334|24.83,92.80
Amadora|579|38.75,-9.23
Cuautitlán|189|19.67,-99.18
Ipswich|30|52.06,1.16
Toliara|1233|-23.35,43.67
Paris 19 Buttes-Chaumont|141|48.88,2.38
Saki|83|8.67,3.39
Chlef|1234|36.17,1.33
Fontanar|140|23.02,-82.41
Seogwipo|604|33.25,126.56
Concepcion|607|15.33,120.66
Spring Valley|477|36.11,-115.25
Livingstone|1235|-17.84,25.85
Potchefstroom|746|-26.72,27.10
Santa Rosa|79|38.44,-122.71
Sambizanga|106|-8.79,13.28
Proddatūr|177|14.75,78.55
Sittwe|1228|20.15,92.90
Dundo|1009|-7.37,20.82
Basel|1236|47.56,7.57
Meiktila|270|20.88,95.86
Gulu|1237|2.77,32.30
Nijmegen|1238|51.84,5.85
Idkū|846|31.31,30.30
Uppsala|1239|59.86,17.64
Hugli|65|22.91,88.40
Hashtsāl|18|28.63,77.06
Bragança Paulista|14|-22.95,-46.54
Bet Shemesh|331|31.73,34.99
Teresópolis|43|-22.42,-42.98
San Luis Río Colorado|388|32.46,-114.77
Santa Ana|1240|13.99,-89.56
Eugene|467|44.05,-123.09
Nador|556|35.17,-2.93
Al Muharraq|1241|26.26,50.61
Bielsko-Biala|901|49.82,19.05
Marsá Maţrūḩ|1242|31.35,27.24
Almere Stad|1243|52.37,5.21
Burgos|876|42.34,-3.70
Gijang|88|35.24,129.21
Lander|757|10.18,-66.70
Saint-Étienne|572|45.43,4.39
Amroha|102|28.90,78.47
Narashino|327|35.68,140.04
Béjaïa|1244|36.76,5.08
Zhenzhou|28|32.28,119.17
Tempe|188|33.41,-111.91
Xindi|10|29.82,113.47
Oceanside|79|33.20,-117.38
Fengcheng|1|29.83,107.06
Salem|467|44.94,-123.04
Wigan|30|53.54,-2.64
Garden Grove|79|33.77,-117.94
Karaman|1245|37.18,33.22
Oshawa|103|43.90,-78.85
Siverek|649|37.76,39.32
Rancho Cucamonga|79|34.11,-117.59
Cape Coral|322|26.56,-81.95
Tân Châu|633|10.80,105.24
Teluknaga|114|-6.10,106.64
Jiutai|50|44.15,125.83
Chhindwāra|148|22.06,78.94
Itu|14|-23.26,-47.30
Senador Canedo|208|-16.71,-49.09
Khānaqīn|1246|34.35,45.39
Naga|1203|13.62,123.18
Tomakomai|154|42.64,141.60
Tambaram|64|12.92,80.13
San Miguel de Allende|197|20.92,-100.74
Cianjur|114|-6.82,107.14
Pamulang|114|-6.34,106.74
Hitachi|946|36.60,140.65
Timon|343|-5.09,-42.84
Bhetia|238|22.79,86.14
Pathānkot|191|32.27,75.65
Tando Adam|17|25.77,68.66
Badlapur|13|19.16,73.27
Cikupa|114|-6.24,106.51
Puerto Cabello|190|10.47,-68.01
Sakura|327|35.72,140.23
Ube|961|33.94,131.25
Daule|109|-1.86,-79.98
Bayjī|1247|34.93,43.49
Cuddalore|64|11.76,79.77
Santander|1248|43.47,-3.80
Tlemcen|1249|34.88,-1.31
Shimla|1250|31.10,77.17
Shāhīn Shahr|204|32.86,51.55
Croydon|30|51.38,-0.10
Myeik|1251|12.44,98.60
Khān Yūnis|700|31.34,34.31
Dharān|1018|26.81,87.28
Mülheim|317|51.43,6.88
Albacete|1252|38.99,-1.86
Bata|1253|1.86,9.77
Kamakura|81|35.31,139.55
Chicoloapan de Juárez|189|19.42,-98.90
Gadag-Betageri|33|15.42,75.62
Licheng|4|23.30,113.82
Izumo|1144|35.37,132.77
São Caetano do Sul|14|-23.62,-46.55
Pindamonhangaba|14|-22.92,-45.46
Gadag|33|15.43,75.63
Ongata Rongai|1254|-1.40,36.76
Tunja|1255|5.54,-73.36
Lages|456|-27.82,-50.33
Quillacollo|377|-17.39,-66.28
Alcorcón|89|40.35,-3.82
Gisenyi|1256|-1.70,29.26
Poços de Caldas|110|-21.79,-46.56
Isparta|1257|37.76,30.55
Warrington|30|53.39,-2.58
Klaipėda|1258|55.71,21.14
Ramat Gan|665|32.08,34.81
Walsall|30|52.59,-1.98
Herne|317|51.54,7.23
Mansfield|30|53.13,-1.20
Reggio nell'Emilia|721|44.70,10.63
Barreiras|111|-12.15,-44.99
Kēng Tung|1200|21.63,99.93
Sioux Falls|1259|43.54,-96.73
Prizren|1260|42.21,20.74
Dongling|29|41.81,123.58
Ungaran|179|-7.14,110.41
Urayasu|327|35.66,139.90
Long Khánh|254|10.93,107.25
Dagupan|1261|16.04,120.33
Ontario|79|34.06,-117.65
Watthana|58|13.73,100.59
Verāval|45|20.91,70.37
Navsari|45|20.94,72.92
Imabari|583|34.07,133.00
Mansa|1262|-11.20,28.89
Fort Collins|425|40.59,-105.08
Bảo Lộc|979|11.55,107.81
Kulim|552|5.36,100.56
Oshodi|7|6.56,3.34
Bahadurgarh|232|28.69,76.94
Haldia|65|22.06,88.11
Temirtau|595|50.05,72.95
Parnaíba|363|-2.90,-41.78
Carolina|1263|18.38,-65.96
Rāiganj|65|25.61,88.12
Malāyer|565|34.30,48.82
Springfield|616|37.22,-93.30
Sunderland|30|54.90,-1.38
Takaoka|693|36.75,137.02
Baranovichi|792|53.13,26.01
Malda|65|25.00,88.15
Guadalupe|1264|22.75,-102.52
Nishio|129|34.87,137.05
San Luis|1265|-33.29,-66.32
Ouargla|1266|31.95,5.33
Olsztyn|1267|53.78,20.49
Kipushi|134|-11.76,27.25
Yuen Long Kau Hui|907|22.45,114.03
Jaunpur|102|25.75,82.69
Khlong Sam Wa|58|13.87,100.74
Chūō|23|35.67,139.78
Mufulira|453|-12.55,28.24
Deoli|18|28.50,77.23
Jaffna|1268|9.67,80.01
Arad|1269|46.18,21.32
Chetumal|359|18.52,-88.30
Bharūch|45|21.69,72.98
Gurúè|781|-15.47,36.98
San Miguel|514|-34.54,-58.71
Hirosaki|882|40.59,140.47
Chalco de Díaz Covarrubias|189|19.26,-98.90
Toulon|362|43.12,5.93
Hoshiārpur|191|31.54,75.91
Calabozo|1270|8.92,-67.43
Jabālyā|700|31.53,34.48
Cuauhtémoc|211|28.41,-106.87
Araraquara|14|-21.79,-48.18
Yopal|1271|5.34,-72.39
Ituzaingó|793|-27.59,-56.69
Piranshahr|523|36.70,45.14
Mahābād|523|36.76,45.72
Florencia|1272|1.62,-75.60
Tây Hồ|34|21.07,105.81
Moratuwa|473|6.77,79.88
Angers|832|47.47,-0.55
Ilford|30|51.56,0.07
Hasilpur|11|29.69,72.55
Rio das Ostras|43|-22.53,-41.95
Pátra|1273|38.25,21.74
Đồng Xoài|254|11.53,106.88
Jamālpur|1070|24.92,89.95
Kushiro|154|42.98,144.37
Berezniki|326|59.41,56.82
Awka|202|6.21,7.07
Volgodonsk|290|47.51,42.15
Oyama|577|36.30,139.80
Ijero-Ekiti|661|7.82,5.07
Jīnd|232|29.32,76.32
Miass|272|55.05,60.11
Tuguegarao|1274|17.62,121.72
Carúpano|705|10.67,-63.25
Kumbakonam|64|10.96,79.39
Plumbon|114|-6.71,108.47
Darmstadt|469|49.87,8.65
Mary|1275|37.59,61.83
Novocherkassk|290|47.42,40.09
Elk Grove|79|38.41,-121.37
Reẖovot|947|31.89,34.81
Ashkelon|1057|31.67,34.57
Mohali|191|30.68,76.72
Sampit|845|-2.53,112.95
Clarksville|441|36.53,-87.36
Wan Chai|1276|22.28,114.17
Linköping|1277|58.41,15.62
Iwata|396|34.70,137.85
Kamalia|11|30.73,72.65
Pembroke Pines|322|26.00,-80.22
Maicao|1201|11.38,-72.24
Obihiro|154|42.92,143.20
Fatehpur|102|25.93,80.81
Osnabrück|580|52.27,8.05
Calama|711|-22.46,-68.92
Nepalgunj|1179|28.05,81.62
Comitán|503|16.24,-92.14
Ocumare del Tuy|757|10.12,-66.78
Niiza|243|35.82,139.56
Greater Sudbury|103|46.49,-80.99
Khobar|259|26.28,50.21
Songcheng|66|26.88,120.00
Bang Khun Thian|58|13.66,100.43
Murfreesboro|441|35.85,-86.39
Bushehr|1278|28.97,50.84
Dar Bouazza|82|33.52,-7.82
Tonk|94|26.17,75.79
Saqqez|784|36.25,46.27
Béchar|1279|31.62,-2.22
Tam Kỳ|250|15.57,108.47
Gölbaşı|84|39.79,32.81
Francisco Morato|14|-23.28,-46.75
Bima|654|-8.46,118.73
Mu-se|1200|24.00,97.90
Udupi|33|13.33,74.75
Shahrud|1280|36.42,54.98
Banjaran|114|-7.05,107.59
Thenali|177|16.24,80.64
Mthatha|305|-31.59,28.78
Hengshan|22|45.21,130.90
Slough|30|51.51,-0.60
Bocoio|541|-12.47,14.14
Port Saint Lucie|322|27.29,-80.35
Sītāpur|102|27.56,80.68
Zenica|437|44.20,17.90
Solingen|317|51.17,7.08
Itapetininga|14|-23.59,-48.05
Ðông Hà|1281|16.82,107.10
Corona|79|33.88,-117.57
Ḩawallī|1282|29.33,48.03
Musoma|1218|-1.50,33.80
Inisa|476|7.85,4.33
Nazran|1283|43.23,44.77
Ilagan|1274|17.15,121.89
Port-Gentil|1284|-0.72,8.78
Bhadrāvati|33|13.85,75.71
Santana de Parnaíba|14|-23.44,-46.92
Hadano|81|35.37,139.22
Piraeus|457|37.94,23.65
Vapi|45|20.37,72.90
Bournemouth|30|50.72,-1.88
Sidon|1285|33.56,35.37
Caxias|343|-4.86,-43.36
‘Ibrī|1286|23.23,56.52
Jomvu|269|-3.99,39.61
Garissa|1287|-0.45,39.65
Moga|191|30.81,75.17
Peterborough|30|52.57,-0.25
Piedecuesta|518|6.99,-73.05
Tongzhou|3|39.90,116.66
Ludwigshafen am Rhein|1080|49.48,8.45
Lat Krabang|58|13.72,100.78
Şalālah|1288|17.02,54.09
Büyükçekmece|6|41.02,28.59
Rāj-Nāndgaon|315|21.10,81.03
Aydın|1289|37.85,27.84
Envigado|147|6.18,-75.59
Itapecerica da Serra|14|-23.72,-46.85
Al-Junaynah|1290|13.45,22.45
Anbu|4|23.45,116.68
McKinney|131|33.20,-96.62
Mostaganem|1291|35.93,0.09
Chirchiq|1194|41.47,69.58
Bandar-e Māhshahr|378|30.56,49.19
Leverkusen|317|51.03,6.98
Pandi|607|14.87,120.96
Capas|607|15.33,120.59
Ning’er|48|23.04,101.04
Haarlem|418|52.38,4.64
Arnhem|1238|51.98,5.91
Nkongsamba|239|4.95,9.94
El Vigía|879|8.61,-71.66
Araucária|156|-25.59,-49.41
Robertsonpet|33|12.96,78.28
Kitale|1292|1.02,35.01
Suleja|676|9.18,7.18
Pouso Alegre|110|-22.23,-45.94
Taza|279|34.21,-4.01
Oxford|30|51.75,-1.26
Al Maţarīyah|492|31.18,32.03
Kunduz|1293|36.73,68.86
Fengcheng|28|34.70,116.59
Trảng Bàng|1109|11.03,106.36
Unnāo|102|26.55,80.49
N'dalatando|1294|-9.30,14.91
Budaun|102|28.04,79.13
Ōgaki|708|35.35,136.62
Newport|752|51.59,-3.00
Coquimbo|1295|-29.95,-71.34
Baubau|779|-5.46,122.60
Đưc Trọng|979|11.74,108.37
Blitar|95|-8.10,112.17
Alagoinhas|111|-12.14,-38.42
KwaDukuza|87|-29.33,31.29
Miyakonojō|710|31.73,131.07
Madhyamgram|65|22.69,88.45
Lancaster|79|34.70,-118.14
Rubtsovsk|485|51.51,81.21
Tacheng|75|46.75,82.96
Kindia|1184|10.06,-12.87
Tauranga|1296|-37.69,176.17
Kalemie|1297|-5.95,29.19
Chatuchak|58|13.83,100.56
San Juan de los Morros|1270|9.91,-67.35
Sayama|243|35.85,139.41
Sullana|486|-4.90,-80.69
's-Hertogenbosch|1038|51.70,5.30
Szeged|1298|46.25,20.15
Malakal|1299|9.53,31.66
Chittoor|177|13.21,79.10
Toledo|156|-24.71,-53.74
Salamanca|197|20.57,-101.20
Ban Khlong Prawet|58|13.72,100.68
La Gi|979|10.66,107.77
Anderlecht|319|50.84,4.31
Mytishchi|1027|55.91,37.73
Delegación Cuajimalpa de Morelos|15|19.37,-99.29
Hebron|1300|31.53,35.09
Camaragibe|187|-8.02,-34.98
Mogi Guaçu|14|-22.37,-46.95
Mejicanos|566|13.72,-89.19
Trà Vinh|1301|9.95,106.34
Parepare|220|-4.01,119.63
Jāmuria|65|23.70,87.08
Koudougou|1302|12.25,-2.37
Taunggyi|1200|20.79,97.04
Dhamār|1303|14.54,44.41
Ash Sharqāt|1247|35.52,43.23
Uzhhorod|1304|48.62,22.29
Dijon|1305|47.31,5.01
Salavat|293|53.38,55.91
Ede|476|7.74,4.44
Sukrah|1306|36.88,10.25
Manzanillo|1307|19.12,-104.34
Jalapa|1308|14.64,-89.99
Paech’ŏn-ŭp|1083|37.99,126.30
Cary|347|35.79,-78.78
Tahoua|1309|14.89,5.27
Alexandria|644|38.80,-77.05
Tuxtepec|988|18.09,-96.13
Puthia|409|24.37,88.83
Paris 16 Passy|141|48.86,2.28
Zhicheng|10|30.30,111.50
Ang Mo Kio New Town|52|1.38,103.84
Limuru|600|-1.11,36.64
San Miguel del Padrón|140|23.10,-82.33
Tarija|1310|-21.54,-64.73
Patos de Minas|110|-18.58,-46.52
Oldenburg|580|53.14,8.21
Paris 17 Batignolles-Monceau|141|48.88,2.32
Matsusaka|869|34.58,136.54
Catamarca|1311|-28.47,-65.79
Tochigi|577|36.38,139.73
Bordj Bou Arreridj|1312|36.07,4.76
Dīla|1142|6.42,38.32
Jaigaon|65|26.85,89.38
Atibaia|14|-23.12,-46.55
Batāla|191|31.81,75.20
Grenoble|572|45.18,5.71
Sāmarrā’|1247|34.20,43.89
Tempe Junction|188|33.41,-111.94
Palmdale|79|34.58,-118.12
George Town|1065|5.41,100.34
El Achir|1312|36.06,4.63
Hayward|79|37.67,-122.08
Orai|102|25.99,79.45
Thốt Nốt|212|10.27,105.53
Gweru|1313|-19.45,29.82
Abaetetuba|215|-1.72,-48.88
Panguíla|468|-8.69,13.45
Chom Thong|58|13.68,100.48
Sunggal|119|3.58,98.62
Salzburg|1314|47.80,13.04
Diourbel|292|14.65,-16.24
Ueda|751|36.40,138.28
Aberdeen|1315|22.25,114.15
Salinas|79|36.68,-121.66
Cuautla|805|18.81,-98.96
Perbaungan|119|3.57,98.96
Nong Chok|58|13.86,100.86
Ussuriysk|502|43.80,131.96
Arif Wala|201|26.32,66.30
Nanpiao|29|41.10,120.75
Livorno|756|43.54,10.33
Río Cuarto|143|-33.13,-64.35
Harar|1316|9.31,42.12
Tiraspol|1317|46.84,29.63
Enfield Town|30|51.65,-0.08
Westonaria|26|-26.32,27.65
Lizhi|1|29.70,107.40
Hitachi-Naka|946|36.40,140.53
Saharsa|183|25.87,86.60
Qalyub|263|30.18,31.21
Escuintla|1318|14.30,-90.79
Marbella|444|36.52,-4.89
Ereğli|228|37.51,34.05
Batu Pahat|367|1.85,102.93
Sitiawan|410|4.22,100.70
Mariveles|607|14.43,120.49
San Pablo de las Salinas|189|19.67,-99.09
Lampang|1319|18.29,99.49
York|30|53.96,-1.08
Bạc Liêu|1067|9.29,105.73
Juja|600|-1.10,37.01
Nek’emtē|638|9.08,36.55
Örebro|1320|59.27,15.21
Al Miqdādīyah|1246|33.98,44.94
Katsuta|946|36.38,140.53
Malabo|1321|3.76,8.78
Vidisha|148|23.53,77.81
Tuy Hòa|663|13.10,109.32
Yizhou|47|24.50,108.67
Xinqiao|0|31.07,121.31
Sunnyvale|79|37.37,-122.04
Tema|155|5.67,-0.02
Yichun|22|47.72,128.88
Đức Phổ|922|14.81,108.96
San Martin Texmelucan de Labastida|180|19.28,-98.44
Ar Ramthā|527|32.56,36.01
Hanumāngarh|94|29.58,74.33
Zemun|253|44.85,20.40
Telford|30|52.68,-2.45
Kisi|83|9.08,3.85
Nilópolis|43|-22.81,-43.41
Villa Canales|324|14.48,-90.53
Guyong|607|14.84,120.98
Settat|82|33.00,-7.62
Brusque|456|-27.10,-48.91
Paço do Lumiar|343|-2.53,-44.11
Jampur|11|29.64,70.60
Port Louis|1322|-20.16,57.50
Kawanishi|209|34.82,135.42
Thānesar|232|29.97,76.83
Kajansi|185|0.22,32.53
Al Ḩawāmidīyah|71|29.90,31.25
Hassan|33|13.01,76.10
Lianghu|16|29.99,120.90
Kishangarh|94|26.59,74.85
Birendranagar|1323|28.60,81.62
Dalūpura|18|28.61,77.32
Guangshui|10|31.62,114.00
Saint-Denis|1324|-20.88,55.45
Brăila|1325|45.27,27.97
Lyubertsy|1027|55.68,37.89
Bumba|1326|2.19,22.47
Rudrapur|571|28.98,79.40
La Serena|1295|-29.91,-71.25
Miskolc|1327|48.10,20.78
Abū Kabīr|667|30.73,31.67
Fu’an|66|27.09,119.64
Kitengela|1254|-1.48,36.96
Frisco|131|33.15,-96.82
Zhaodong|22|46.05,125.96
Wujiaqu|75|44.16,87.52
Shomolu|7|6.54,3.37
Janzūr|1328|32.82,13.02
Xai-Xai|1329|-25.05,33.64
Springfield|466|42.10,-72.59
Nalgonda|42|17.05,79.27
Katabi|185|0.08,32.47
Gwangyang|928|34.94,127.70
Kovrov|770|56.36,41.32
Viranşehir|649|37.22,39.76
Noda|327|35.95,139.87
San Cristóbal|1330|18.42,-70.11
East Chattanooga|441|35.07,-85.25
Limassol|1331|34.68,33.04
Kariya|129|34.98,136.98
Pasadena|131|29.69,-95.21
Mīt Ghamr|492|30.72,31.26
Sanshui|4|23.15,112.89
Jackson|1332|32.30,-90.18
Enschede|1333|52.22,6.90
Boshan|27|36.48,117.83
Hazāribāgh|238|23.99,85.36
Yangchun|4|22.17,111.78
Souk Ahras|1334|36.29,7.95
Musanze|1335|-1.50,29.63
Medinīpur|65|22.42,87.32
Andong|598|36.57,128.73
Bālurghāt|65|25.22,88.78
Pomona|79|34.06,-117.75
Valle de La Pascua|1270|9.22,-66.01
Chincha Alta|913|-13.41,-76.13
Cairns|105|-16.92,145.77
Fyzābād|102|26.78,82.15
Thị Trấn Thuận Châu|1336|21.44,103.69
Dinapore|183|25.64,85.05
Dingzhou|49|38.51,114.99
Kansas City|719|39.11,-94.63
As Samawah|1337|31.33,45.29
Porbandar|45|21.64,69.61
Sinp’o|536|40.04,128.19
Pengpu|0|31.29,121.44
Wazirabad|11|32.44,74.12
Lakewood|425|39.70,-105.08
Baqubah|1246|33.75,44.61
Sumayl|801|36.86,42.85
Simele|801|36.86,42.85
Neuss|317|51.20,6.69
Chenghua|4|23.46,116.77
Songnim-ni|859|38.76,125.64
Bānda|102|25.48,80.33
Cần Giuộc|1109|10.61,106.67
Longfeng|22|46.53,125.10
Beining|29|41.60,121.79
Gonbad-e Kāvūs|1016|37.25,55.17
Etwatwa|26|-26.13,28.45
Higashimurayama|23|35.75,139.47
Garanhuns|187|-8.88,-36.50
Hindupur|177|13.83,77.49
Stavanger|1338|58.97,5.73
Bintulu|707|3.17,113.03
Poole|30|50.71,-1.98
Akhmīm|956|26.56,31.75
Kohat|62|33.58,71.45
Regensburg|213|49.02,12.10
Layyah|11|30.96,70.94
Girga|956|26.34,31.89
Koforidua|1339|6.09,-0.26
Logroño|1340|42.47,-2.45
Beāwar|94|26.10,74.32
Shujaabad|11|29.88,71.29
Escondido|79|33.12,-117.09
Ṣuwayliḥ|1341|32.02,35.84
Erzincan|1342|39.74,39.49
Kırşehir|1343|39.15,34.16
La Laguna|739|28.49,-16.32
Kokshetau|1344|53.28,69.39
Eminabad|11|32.04,74.26
Anantnag|229|33.73,75.15
Kukichūō|243|36.07,139.67
Badajoz|1345|38.88,-6.97
Serilingampalle|42|17.49,78.30
Talcahuano|1078|-36.72,-73.12
Chillán|1346|-36.61,-72.10
Jaranwala|11|31.33,73.42
Kỳ Anh|958|18.06,106.30
Nong Khaem|58|13.71,100.35
Piedras Negras|421|28.70,-100.52
Kızıltepe|1347|37.19,40.58
Musashino|23|35.71,139.56
Paranaguá|156|-25.52,-48.53
Balashikha|1027|55.79,37.95
Raigarh|315|21.90,83.40
Gloucester|103|45.35,-75.63
Vryheid|87|-27.77,30.79
Malkajgiri|42|17.45,78.53
Gimcheon|598|36.12,128.12
Bercham|410|4.64,101.14
Setia Alam|380|3.10,101.46
Bandar Tasik Puteri|380|3.29,101.47
Tordher|62|33.99,72.29
Dili|1348|-8.56,125.57
Shāntipur|65|23.25,88.43
Chishtian|11|29.80,72.86
Playa del Carmen|359|20.63,-87.08
Santa Rita|383|-7.11,-34.98
Split|1349|43.51,16.44
Ursynów|178|52.15,21.05
Hollywood|322|26.01,-80.15
Harunabad|11|29.61,73.14
Shūnan|961|34.08,131.83
Agadez|1350|16.97,7.99
Burnley|30|53.80,-2.23
Watampone|220|-4.54,120.33
Sabha|1351|27.04,14.43
Disūq|1181|31.13,30.65
Cagliari|1352|39.23,9.12
Harrow|30|51.58,-0.33
Berrechid|82|33.27,-7.59
Queimados|43|-22.72,-43.56
Tambacounda|1353|13.77,-13.67
Huddersfield|30|53.65,-1.78
Ārabī|608|9.96,42.49
Kerch|808|45.36,36.48
Saguenay|173|48.42,-71.07
Fazenda Rio Grande|156|-25.66,-49.31
Komaki|129|35.28,136.92
Marvdasht|260|29.87,52.80
Melitopol|431|46.85,35.38
Dunhua|50|43.37,128.23
Bhuj|45|23.25,69.67
Jyväskylä|1354|62.24,25.72
Yonago|1197|35.43,133.33
Ruqi|507|9.97,43.43
Rimini|721|44.06,12.57
Coquitlam|459|49.28,-122.78
Aḍ-Ḍawāḥy|400|31.24,32.28
Arar|1355|30.98,41.04
Valencia|79|34.44,-118.61
Moreno|514|-34.63,-58.79
Tama|23|35.64,139.47
Rockford|113|42.27,-89.09
El Limón|628|10.31,-67.63
Nîmes|582|43.84,4.36
Dundee|489|56.47,-2.97
Bārākpur|65|22.77,88.36
Sujiatun|29|41.66,123.34
Astanajapura|114|-6.80,108.63
Ciudad Delicias|211|28.19,-105.47
Siguiri|1089|11.42,-9.17
Mbanza Kongo|1088|-6.27,14.24
Kamsar|1356|10.65,-14.62
East Hampton|644|37.04,-76.33
Honggang|22|46.40,124.88
Kiambu|600|-1.17,36.84
Clermont-Ferrand|572|45.78,3.09
Joliet|113|41.53,-88.08
Barrie|103|44.40,-79.67
Yima|44|34.74,111.88
Bang Kapi|58|13.77,100.65
Savannah|584|32.08,-81.10
Paterson|914|40.92,-74.17
Kolomna|1027|55.07,38.78
Hājīpur|183|25.69,85.21
Rafsanjān|522|30.41,55.99
Hòa Thành|1109|11.29,106.13
Mestre|978|45.49,12.25
Bridgeport|1357|41.18,-73.19
Kragujevac|253|44.02,20.92
Aktau|1358|43.66,51.17
Nusantara|366|-0.97,116.71
Sasarām|183|24.95,84.02
Iruma|243|35.82,139.37
Renca|60|-33.40,-70.71
Naperville|113|41.79,-88.15
Manama|1359|26.23,50.59
Colima|1307|19.24,-103.71
Bhimavaram|177|16.54,81.52
Lárisa|1360|39.63,22.42
Nakhodka|502|42.84,132.92
Debre Birhan|627|9.68,39.53
Cacuaco|106|-8.78,13.37
Aix-en-Provence|362|43.53,5.45
Cam Ranh|521|11.92,109.16
Jalalpur Jattan|11|32.64,74.21
Matanzas|1361|23.04,-81.58
Beed|13|18.99,75.76
Khasnahzān|193|36.20,44.14
Taozhou|25|30.91,119.41
Saint-Quentin-en-Yvelines|141|48.77,2.02
Bandar Bukit Raja|380|3.09,101.43
Blackburn|30|53.75,-2.48
Rosemont–La Petite-Patrie|173|45.54,-73.61
Colina|60|-33.20,-70.67
Burāri|18|28.76,77.20
Ruda Śląska|901|50.26,18.86
Nouadhibou|1362|20.94,-17.04
Puerto Plata|1363|19.79,-70.69
Urdaneta|1261|15.98,120.57
Krishnanagar|65|23.41,88.49
Xinji|49|37.93,115.22
Jutiapa|1364|14.28,-89.89
Chitradurga|33|14.22,76.40
Bueng Kum|58|13.79,100.67
Cambridge|30|52.20,0.12
Kampung Pasir Gudang Baru|367|1.47,103.88
Kampung Sungai Glugur|1065|5.37,100.31
Dibrugarh|334|27.48,94.91
Médéa|1365|36.26,2.75
Taishan|4|22.25,112.78
El Eulma|998|36.15,5.69
Pécs|1366|46.08,18.23
Giá Rai|1067|9.23,105.46
Abohar|191|30.14,74.20
Tiruvannamalai|64|12.23,79.07
Teixeira de Freitas|111|-17.54,-39.74
Gainesville|322|29.65,-82.32
Concordia|1007|-31.39,-58.02
Botucatu|14|-22.89,-48.45
Fujieda|396|34.87,138.27
Spanish Town|1367|17.99,-76.96
Blackpool|30|53.82,-3.05
Urganch|1368|41.55,60.63
Bukoba|1369|-1.33,31.81
Kaithal|232|29.80,76.40
Ingombota|106|-8.82,13.23
Brest|1061|48.39,-4.49
Basildon|30|51.57,0.46
Franco da Rocha|14|-23.32,-46.73
Salamanca|876|40.97,-5.66
Villeray–Saint-Michel–Parc-Extension|173|45.56,-73.61
Mesquite|131|32.77,-96.60
Ashikaga|577|36.33,139.45
Huyện Lâm Hà|979|11.82,108.21
Acheng|22|45.55,126.95
Kelowna|459|49.88,-119.49
Umarkot|17|25.36,69.74
León|1370|12.44,-86.88
Kakamigahara|708|35.42,136.87
Le Mans|832|48.00,0.20
Lodhran|11|29.53,71.63
Campo Largo|156|-25.46,-49.53
Trois-Rivières|173|46.35,-72.55
Hailin|22|44.57,129.39
Tsuchiura|946|36.09,140.21
Elektrostal’|1027|55.79,38.46
Balasore|267|21.49,86.93
Yong’an|1|31.02,109.46
Kampong Pasir Ris|52|1.38,103.93
Huelva|444|37.27,-6.94
Navoiy|1371|40.08,65.38
Syracuse|31|43.05,-76.15
Pinetown|87|-29.82,30.89
Kusatsu|796|35.02,135.97
Nanjin|1|29.98,106.27
Guelph|103|43.55,-80.26
Qianjiang|1|29.53,108.77
Godhra|45|22.78,73.61
Khemisset|186|33.82,-6.07
Çanakkale|1372|40.16,26.41
Torrance|79|33.84,-118.34
Três Lagoas|351|-20.79,-51.70
San Jose|1082|12.35,121.07
Ladysmith|87|-28.56,29.78
Lévis|173|46.80,-71.18
Heidelberg|497|49.41,8.69
Fresnillo|1264|23.17,-102.87
Touggourt|1373|33.11,6.07
Shillong|1374|25.57,91.88
Surprise|188|33.63,-112.33
Norwich|30|52.63,1.30
Tịnh Biên|633|10.60,104.94
Moriguchi|107|34.73,135.57
Amiens|1029|49.90,2.30
Cai Lậy|945|10.40,106.12
Rewāri|232|28.20,76.62
Basirhat City|65|22.66,88.85
Aalborg|1375|57.05,9.92
La Trinidad|938|16.45,120.59
Ghardaïa|1376|32.49,3.67
Timika|1377|-4.61,136.68
Pyatigorsk|664|44.05,43.05
Teófilo Otoni|110|-17.86,-41.51
Mbanza-Ngungu|674|-5.26,14.86
Mercier–Hochelaga-Maisonneuve|173|45.57,-73.55
Okinawa|852|26.34,127.80
Middlesbrough|30|54.58,-1.23
Shahrisabz|923|39.06,66.83
Moro|17|26.66,68.00
Ch’ŏngdan-ŭp|1083|37.97,125.94
Rybnik|901|50.10,18.54
Saïda|1378|34.83,0.15
Tuzla|437|44.54,18.67
eMbalenhle|747|-26.53,29.07
Trindade|208|-16.65,-49.49
Khanpur|11|28.65,70.66
Columbia|1379|34.00,-81.03
Inezgane|436|30.36,-9.54
Puerto Cortez|392|15.83,-87.93
Pasadena|79|34.15,-118.14
Kāsipur|20|23.61,90.48
Toowoomba|105|-27.56,151.95
Paderborn|317|51.72,8.75
Misato, Saitama|243|35.84,139.88
Chhatarpur|148|24.92,79.59
Kimberley|1380|-28.73,24.76
Alto Hospicio|1165|-20.27,-70.10
Ciego de Ávila|1381|21.84,-78.76
Samālūţ|911|28.31,30.71
Jieshou|25|33.26,115.36
Maykop|1382|44.61,40.10
Attock City|11|33.77,72.36
Kisaran|119|2.98,99.62
Mojokerto|95|-7.47,112.43
Facatativá|465|4.81,-74.35
Masai|367|1.49,103.88
Punto Fijo|1010|11.69,-70.20
Myingyan|270|21.46,95.39
Kamālshahr|225|35.86,50.87
Mandsaur|148|24.07,75.07
Zheleznodorozhnyy|1027|55.74,38.02
Chas|238|23.64,86.17
Jahrom|260|28.50,53.56
Tours|1383|47.39,0.70
Pālanpur|45|24.17,72.44
Bondoukou|1014|8.04,-2.80
Chichicastenango|1384|14.94,-91.11
Tarragona|182|41.12,1.25
Cachoeirinha|217|-29.95,-51.09
Tobruk|1385|32.09,23.95
Sinch’ŏn-ŭp|1083|38.35,125.48
Abbotsford|459|49.06,-122.25
Bolton|30|53.58,-2.43
Yushu|120|33.00,97.01
Piteşti|1386|44.85,24.87
Potosí|1387|-19.58,-65.75
Limoges|963|45.83,1.25
Salto|14|-23.20,-47.29
Asaka|243|35.80,139.60
Ghazni|1388|33.55,68.42
Orange|79|33.79,-117.85
Wola|178|52.23,20.96
Sanhe|1|29.87,107.73
Īlām|1389|33.64,46.42
Shimotoda|243|35.81,139.69
Comodoro Rivadavia|1390|-45.86,-67.49
Kampung Sungai Ara|1065|5.33,100.27
Fullerton|79|33.87,-117.93
Killeen|131|31.12,-97.73
Norilsk|299|69.35,88.20
Lleida|182|41.62,0.62
Coimbra|1391|40.21,-8.42
Mtwara|1392|-10.27,40.18
Manjhand|17|25.91,68.24
Beni|905|0.49,29.47
Debre Mark’os|627|10.35,37.73
Norzagaray|607|14.91,121.05
Qeładizê|361|36.18,45.13
Nigel|26|-26.43,28.48
Catacamas|1393|14.85,-85.89
Buea|1072|4.15,9.24
Shuizhai|4|23.93,115.76
Al’met’yevsk|261|54.90,52.32
Motherwell|305|-33.79,25.59
McAllen|131|26.20,-98.23
Lakhīmpur|102|27.95,80.78
Ishinomaki|298|38.42,141.30
Mpumalanga|87|-29.81,30.64
Mian Channun|11|30.44,72.36
Ji Paraná|546|-10.89,-61.95
Zaanstad|418|52.45,4.81
Kabin Buri|1394|13.95,101.72
Kuwana|869|35.05,136.67
Ayacucho|1395|-13.16,-74.22
Torbat-e Ḩeydarīyeh|132|35.27,59.22
Shanhaiguan|49|40.00,119.75
Chamartín|89|40.46,-3.68
Şaḩam|1396|24.17,56.89
Abéché|1397|13.83,20.83
Peristéri|457|38.02,23.69
Amersfoort|743|52.16,5.39
Darwin|1398|-12.46,130.84
Jeongeup|479|35.60,126.92
Bellevue|399|47.61,-122.20
Korolev|1027|55.91,37.83
Valsād|45|20.61,72.93
Shinyanga|645|-3.66,33.42
Sollentuna|210|59.43,17.95
Al Hindīyah|268|32.54,44.22
Yaizu|396|34.87,138.32
Payakumbuh|338|-0.22,100.63
Damoh|148|23.83,79.44
Āsela|638|7.95,39.13
Haldwani|571|29.22,79.53
Irewe|7|6.42,3.14
Batang|179|-6.48,110.71
Gbongan|476|7.48,4.35
Gama|137|-16.03,-48.07
Siem Reap|1399|13.36,103.86
Anaco|386|9.43,-64.46
Purwodadi|179|-7.09,110.92
Koga|946|36.18,139.72
Yuepu|0|31.43,121.42
Hābra|65|22.84,88.66
Sidoarjo|95|-7.45,112.72
Şabāḩ as Sālim|1400|29.26,48.06
Balneário Camboriú|456|-26.99,-48.63
Lausanne|1401|46.52,6.63
Choloma|392|15.61,-87.95
Barcarena|215|-1.51,-48.63
Kairouan|1402|35.68,10.10
Stockport|30|53.41,-2.16
Huadian|50|42.97,126.74
Crato|122|-7.23,-39.41
Kousséri|857|12.08,15.03
Weru|114|-6.71,108.50
Al-'Ubūr|263|30.23,31.48
Kolpino|55|59.75,30.59
Itapipoca|122|-3.49,-39.58
Conselheiro Lafaiete|110|-20.66,-43.79
Sarh|1403|9.15,18.38
Gingoog|419|8.83,125.10
San Juan del Río|196|20.39,-100.00
Sekondi-Takoradi|732|4.93,-1.76
Liuzhi|67|26.23,105.43
Altamira|215|-3.20,-52.21
Naga|333|10.21,123.76
Fuyu|50|45.18,124.82
Wūdān|85|42.93,119.02
Vespasiano|110|-19.69,-43.92
Whitby|103|43.88,-78.93
Metairie|760|29.98,-90.15
Chaohu|25|31.60,117.87
Kolār|33|13.14,78.13
Bizerte|1404|37.27,9.87
Táriba|894|7.82,-72.22
Ejigbo|476|7.90,4.31
Santa Cruz do Sul|217|-29.72,-52.43
Ksar El Kebir|309|35.00,-5.90
Paris 11 Popincourt|141|48.86,2.38
Dabou|1405|5.33,-4.38
Bukit Panjang New Town|52|1.38,103.76
Paris 12 Reuilly|141|48.84,2.39
Bertoua|1406|4.58,13.68
Jacmel|1407|18.24,-72.54
Srikakulam|177|18.30,83.90
Candelaria|345|13.93,121.42
Araruama|43|-22.87,-42.34
Vĩnh Long|1301|10.25,105.97
Praia|1408|14.93,-23.51
Resende|43|-22.47,-44.45
Liangping|1|30.66,107.77
Kirdāsah|71|30.03,31.11
Ponce|1409|18.01,-66.62
Doilungdêqên|365|29.66,90.99
Jieshi|4|22.81,115.83
Hejiang|2|28.81,105.83
Pasir Puteh|528|5.83,102.40
Mandya|33|12.52,76.90
Xiayang|0|31.15,121.12
Bhisho|305|-32.85,27.44
Subang|114|-6.57,107.76
Madhurampur Dehri|183|24.97,84.20
Negombo|473|7.21,79.84
Irákleion|1410|35.33,25.14
Hampton|644|37.03,-76.35
Wuyishan|66|27.76,118.03
Miramar|322|25.99,-80.23
Jiagedaqi|85|50.42,124.12
Bilqās|492|31.21,31.36
Rangkasbitung|159|-6.36,106.25
Odintsovo|1027|55.67,37.28
Foggia|854|41.46,15.55
Antsiranana|1411|-12.32,49.29
Kānchrāpāra|65|22.96,88.43
San Juan Sacatepéquez|324|14.72,-90.64
Minoh|107|34.83,135.47
Funtua|451|11.52,7.31
St. Catharines|103|43.17,-79.24
Dawei|1251|14.08,98.19
Igboho|83|8.84,3.76
Gunungsitoli|119|1.29,97.61
Apeldoorn|1238|52.21,5.97
Marīvān|784|35.52,46.18
Phủ Lý|651|20.55,105.91
Divo|927|5.84,-5.36
Huinong|40|39.23,106.77
Ebina|81|35.38,139.40
Larache|309|35.19,-6.16
Varginha|110|-21.55,-45.43
Paris 14 Observatoire|141|48.83,2.33
Būsh|936|29.15,31.13
Mlolongo|1222|-1.40,36.94
Guarapari|574|-20.67,-40.50
Tương Mai|34|20.99,105.86
San José del Cabo|1003|23.05,-109.70
West Valley City|1107|40.69,-112.00
Kisarazu|327|35.38,139.93
Gejiu|48|23.36,103.15
Bacău|1412|46.57,26.91
Saaba|121|12.37,-1.41
Mingaladon|68|16.92,96.10
Dimāpur|1413|25.91,93.72
Sasolburg|539|-26.81,27.82
Cheras|223|3.11,101.73
Tasek Glugor|1065|5.48,100.50
Osorno|1012|-40.57,-73.13
Araras|14|-22.36,-47.38
Tumxuk|75|39.87,79.06
Kushtia|214|23.90,89.12
Pitalito|768|1.85,-76.05
Baliuag|607|14.95,120.90
Hoàn Kiếm|34|21.03,105.85
Isahaya|702|32.84,130.04
San Juan|345|14.56,121.13
Dayton|346|39.76,-84.19
Cẩm Phả Mines|948|21.02,107.30
Petapa|324|14.50,-90.56
Māler Kotla|191|30.53,75.88
Buguma|142|4.74,6.86
Itaituba|215|-4.28,-55.98
Shiqiao|4|22.95,113.36
Pyay|1020|18.82,95.22
Rabak|797|13.18,32.74
Tây Ninh|1109|11.31,106.10
Tyre|1285|33.27,35.19
Kutaisi|1414|42.27,42.69
Andīmeshk|378|32.46,48.35
Siwān|183|26.22,84.36
Madrid|465|4.73,-74.26
Angono|345|14.53,121.15
Cartago|123|4.75,-75.91
Shahreẕā|204|32.01,51.86
Hinthada|1035|17.65,95.46
Apucarana|156|-23.55,-51.46
Cap-Haïtien|1415|19.76,-72.20
Baturaja|170|-4.13,104.17
Inazawa|129|35.25,136.78
Rodriguez|345|14.76,121.20
Kalol|45|23.25,72.50
Mīāndoāb|523|36.97,46.11
São Mateus|574|-18.72,-39.86
Laghouat|1416|33.80,2.87
Nevinnomyssk|664|44.63,41.94
San Mateo|345|14.70,121.12
Ţahţā|956|26.77,31.50
San Juan|93|14.60,121.03
Sibiu|1417|45.80,24.15
Olathe|719|38.88,-94.82
El Geneina Fort|1290|13.47,22.46
Ikirun|476|7.91,4.67
Shenglilu|1|29.35,105.88
San Nicolás de los Arroyos|514|-33.33,-60.21
Léogâne|264|18.51,-72.63
Adiwerna|179|-6.94,109.13
Cametá|215|-2.24,-49.50
Al Qurnah|242|31.02,47.43
Abakaliki|1418|6.32,8.11
Vitória de Santo Antão|187|-8.12,-35.29
Warren|475|42.49,-83.01
Cizre|1419|37.33,42.18
Bānkura|65|23.23,87.07
İnegol|91|40.08,29.51
Ebetsu|154|43.11,141.55
Anyama|46|5.49,-4.05
Jiawang|28|34.43,117.44
Singaraja|450|-8.11,115.09
Pātan|45|23.85,72.13
Würzburg|213|49.79,9.95
Barysaw|1420|54.23,28.50
Đồng Hới|1281|17.47,106.62
Randfontein|26|-26.18,27.70
Pervouralsk|216|56.91,59.94
Gondā City|102|27.13,81.95
Madīnat Ḩamad|1421|26.12,50.51
Ōme|23|35.78,139.24
Sinnūris|576|29.41,30.87
Votorantim|14|-23.55,-47.44
Milagro|109|-2.13,-79.59
Jaú|14|-22.30,-48.56
Thandwe|1228|18.47,94.37
Thornton|425|39.87,-104.97
Valdivia|1422|-39.81,-73.25
Olmaliq|1194|40.84,69.60
Okrika|142|4.74,7.08
High Wycombe|30|51.63,-0.75
Carrollton|131|32.95,-96.89
Talisay|333|10.24,123.85
Gao|1423|16.27,-0.04
Dhaulpur|94|26.69,77.88
Tarime|1218|-1.35,34.37
Milton|103|43.52,-79.88
M'Sila|1424|35.71,4.54
Narita|327|35.78,140.32
Franceville|1425|-1.63,13.58
Puqi|10|29.72,113.88
Tondabayashichō|107|34.50,135.60
Sandachō|209|34.88,135.23
Gondiā|13|21.46,80.19
Dunedin|1426|-45.87,170.50
Kislovodsk|664|43.91,42.72
Kyauktan|68|16.64,96.33
Schaerbeek|319|50.87,4.38
Hoofddorp|418|52.30,4.69
Machiques|174|10.06,-72.55
Palakkad|369|10.77,76.65
Silifke|558|36.38,33.93
Charleston|1379|32.78,-79.93
Langley|459|49.10,-122.66
Midland|131|32.00,-102.08
Fujinomiya|396|35.22,138.62
Mingala Tangnyunt|68|16.79,96.17
Innsbruck|1427|47.26,11.39
Bragança|215|-1.05,-46.77
Kingston|103|44.23,-76.48
Wugang|92|26.73,110.63
Gloucester|30|51.87,-2.24
Kabal|62|34.79,72.28
Waco|131|31.55,-97.15
Zama|81|35.49,139.39
Manokwari|1428|-0.86,134.06
Valinhos|14|-22.97,-47.00
Dimitrovgrad|487|54.21,49.62
Zhalantun|85|48.01,122.74
Bettiah|183|26.80,84.50
Maijdi|77|22.87,91.10
São Félix do Xingu|215|-6.64,-51.99
San Pedro Garza García|288|25.66,-100.40
Sapucaia do Sul|217|-29.82,-51.15
Kombolcha|627|11.08,39.74
Muricay|320|7.83,123.48
Sterling Heights|475|42.58,-83.03
Surat Thani|1429|9.14,99.33
Fürth|213|49.48,10.99
Ferrara|721|44.84,11.62
Quận Đức Thịnh|1430|10.31,105.74
Isidro Casanova|514|-34.70,-58.59
Ōmuta|194|33.03,130.45
Villa Mercedes|1078|-37.40,-71.98
Fuji|2|29.15,105.37
Palwal|232|28.14,77.33
Bielany|178|52.29,20.94
Dawukou|40|39.04,106.40
Bulaon|607|15.08,120.66
Garut|114|-7.25,107.92
Ajdabiya|1431|30.76,20.23
Abiko|327|35.87,140.02
Kadoma|107|34.74,135.57
Majie|48|25.03,102.64
Bhakkar|11|31.63,71.06
Kāshmar|132|35.24,58.47
Jijel|1432|36.82,5.76
Martapura|463|-3.41,114.86
Villeurbanne|572|45.77,4.88
Hải Châu|250|15.92,108.13
Limbe|1072|4.02,9.21
Rānīganj|65|23.62,87.13
Hepo|4|23.43,115.83
Iranshahr|542|27.20,60.68
Soubré|729|5.78,-6.59
Onomichi|274|34.42,133.20
Denton|131|33.21,-97.13
Etah|102|27.56,78.66
Pīlibhīt|102|28.63,79.80
Shangzhi|22|45.21,128.00
Lashio|1200|22.94,97.75
Novomoskovsk|609|54.01,38.29
Matsubara|107|34.57,135.55
Abengourou|1433|6.73,-3.50
Al Bāb|145|36.37,37.52
Shuangcheng|22|45.38,126.31
Exeter|30|50.72,-3.53
Ho|1434|6.60,0.47
Narowal|11|32.10,74.87
Lào Cai|1435|22.49,103.97
Al Ajaylat|1436|32.76,12.38
Udon Thani|1437|17.42,102.79
Baḥarkah|193|36.32,44.04
Bayan Lepas|1065|5.30,100.26
Rajapalayam|64|9.45,77.55
Zipaquirá|465|5.02,-74.00
Jīroft|522|28.68,57.74
Cedar Rapids|1115|42.01,-91.64
Dongyang|16|29.27,120.23
Nantou|4|22.72,113.29
Botad|45|22.17,71.67
Nablus|1300|32.22,35.25
New Haven|1357|41.31,-72.93
Arcahaie|264|18.77,-72.51
Jiazi|4|22.88,116.07
Foumban|748|5.73,10.90
Roseville|79|38.75,-121.29
Quilpué|811|-33.05,-71.44
Rawson|1438|-31.58,-68.54
Sīdī Ḥusayn|439|36.76,10.12
Kati|1439|12.74,-8.07
Seri Kembangan|380|3.03,101.72
Colchester|30|51.89,0.90
Umeå|1440|63.83,20.26
Din Daeng|58|13.79,100.57
Chaman|201|30.92,66.45
Sennar|1004|13.57,33.57
Masaya|1441|11.97,-86.10
Visalia|79|36.33,-119.29
Nankana Sahib|11|31.45,73.71
Caála|509|-12.85,15.56
Sonārgaon|20|23.65,90.62
Dongxing|47|21.55,107.97
Tottenham|30|51.60,-0.07
Aley|1442|33.81,35.60
San Martin|486|-5.19,-80.67
Tychy|901|50.14,18.97
Cambridge|103|43.36,-80.31
Mardin|1347|37.31,40.74
Pingxiang|47|22.10,106.76
Zwolle|1333|52.51,6.09
Baidoa|1443|3.11,43.65
Sầm Sơn|371|19.73,105.90
Santo António|4|22.20,113.54
Lugazi|185|0.37,32.94
Salford|30|53.49,-2.29
Mandi Bahauddin|11|32.59,73.49
Tokat|1444|40.31,36.55
Ô Môn|212|10.11,105.62
Gapan|607|15.31,120.95
Deoria|102|26.50,83.78
Bayambang|1261|15.81,120.46
Mianwali|11|32.58,71.53
Bat Yam|665|32.02,34.75
Coral Springs|322|26.27,-80.27
Sherbrooke|173|45.40,-71.90
Al Bayḑā’|1445|32.76,21.76
Sabará|110|-19.89,-43.81
Acilia-Castel Fusano-Ostia Antica|130|41.76,12.33
Thousand Oaks|79|34.17,-118.84
Columbia|616|38.95,-92.33
Colatina|574|-19.54,-40.63
Győr|1446|47.68,17.64
Copiapó|1447|-27.37,-70.33
Kokubunji|23|35.70,139.48
Quibdó|1448|5.69,-76.66
Guelmim|1449|28.99,-10.06
Charallave|757|10.24,-66.86
Shahr-e Kord|1450|32.33,50.86
Malambo|271|10.86,-74.77
Tatuí|14|-23.36,-47.86
Iwakuni|961|34.16,132.22
Leiyang|92|26.40,112.86
Białołeka|178|52.32,20.97
Cadiz|620|10.95,123.29
Carnot|1451|4.94,15.88
Zacatecas|1264|22.77,-102.58
Elizabeth|914|40.66,-74.21
Daur|17|26.46,68.32
Bingöl|1452|38.88,40.49
Sātkhira|214|22.71,89.07
Parung|114|-6.42,106.73
Palo Negro|628|10.17,-67.54
Stamford|1357|41.05,-73.54
Idlib|1453|35.93,36.63
Moanda|674|-5.93,12.37
Sīnah|801|36.81,43.04
Ōsaki|298|38.59,140.97
Magelang|179|-7.47,110.22
Concord|79|37.98,-122.03
Leiria|1454|39.74,-8.81
Puno|1013|-15.84,-70.02
Kamyshin|321|50.09,45.41
Shuanglonghu|1|29.72,106.61
Nimach|94|24.46,74.87
Kafr ad Dawwār|846|31.13,30.13
Águas Claras|137|-15.84,-48.03
Novocheboksarsk|597|56.11,47.48
Besançon|1305|47.25,6.02
Thành phố Sông Công|685|21.48,105.84
Rosario|345|13.63,121.22
Khardah|65|22.72,88.38
Sakakah|1455|29.97,40.21
Khenifra|1114|32.93,-5.66
Al Manāqil|815|14.25,32.99
Rustavi|1456|41.56,44.98
Manzanillo|1189|20.34,-77.12
Yavatmāl|13|20.39,78.13
Hālīsahar|65|22.93,88.42
Serpukhov|1027|54.92,37.42
Rionegro|147|6.16,-75.37
Shache|75|38.42,77.24
Khanna|191|30.71,76.22
Koidu|987|8.64,-10.97
Norman|446|35.22,-97.44
Mosquera|465|4.71,-74.23
Bento Gonçalves|217|-29.17,-51.52
Buôn Hồ|663|12.95,108.30
Chũ|648|21.37,106.57
Västerås|1457|59.62,16.55
Seto|129|35.23,137.10
Titāgarh|65|22.74,88.37
Newcastle under Lyme|30|53.00,-2.23
Opole|1458|50.67,17.93
Worcester|61|-33.65,19.45
Elbląg|1267|54.15,19.41
Gaojing|0|31.32,121.48
Sirajganj|409|24.46,89.71
Jequié|111|-13.86,-40.09
Płock|178|52.55,19.71
Siguatepeque|1459|14.60,-87.83
Wałbrzych|449|50.77,16.28
Yevlakh|1460|40.62,47.15
Al Manzalah|492|31.16,31.94
Wau|1461|7.70,27.99
Songnan|0|31.35,121.48
Athens|584|33.96,-83.38
Amaigbo|284|5.79,7.84
Chiang Mai|1462|18.79,98.98
Lafia|1463|8.49,8.52
Jiangyou|2|31.77,104.72
Cikampek|114|-6.42,107.46
Tengyue|48|24.99,98.51
Shajing|4|22.75,113.82
Jinfeng|127|28.24,116.60
Sancti Spíritus|1464|21.93,-79.44
Mataró|182|41.54,2.44
Barretos|14|-20.56,-48.57
Kent|399|47.38,-122.23
Pakokku|1465|21.33,95.08
Murom|770|55.57,42.02
Daska|11|32.32,74.35
Sertãozinho|14|-21.14,-47.99
Hāthras|102|27.60,78.05
Pulong Santa Cruz|345|14.27,121.08
Klaten|179|-7.71,110.61
Khasavyurt|508|43.25,46.59
Neftekamsk|293|56.09,54.26
Simi Valley|79|34.27,-118.78
Bayawan|333|9.36,122.80
Shakargarh|11|32.26,75.16
Jorhat|334|26.76,94.20
La Victoria|628|10.23,-67.33
Pakpattan|11|30.34,73.39
Jingzhi|27|36.31,119.39
Danshui|4|22.80,114.47
Solihull|30|52.41,-1.78
East Los Angeles|79|34.02,-118.17
Lalitpur|102|24.69,78.42
Jombang|95|-7.55,112.23
Maxixe|1466|-23.86,35.35
Nakhon Ratchasima|1467|14.97,102.10
Chinandega|1468|12.63,-87.13
Al Jadīd|1351|27.05,14.40
Lambaré|1060|-25.35,-57.61
Iizuka|194|33.64,130.69
Hua Hin|1469|12.57,99.96
San Carlos del Zulia|174|9.00,-71.93
Rafaḩ|700|31.30,34.24
Ampang|223|3.15,101.77
Guntakal|177|15.17,77.36
Ālā'ĕr|75|40.54,81.27
Santa Clara|79|37.35,-121.96
Pithampur|148|22.60,75.70
Paseh|114|-7.07,107.79
Mothīhāri|183|26.65,84.92
Koganei|23|35.70,139.51
Nossa Senhora de Fátima|4|22.21,113.55
Topeka|719|39.05,-95.68
Orléans|103|45.46,-75.50
Paek'ak|659|39.46,125.61
Huicheng|4|23.04,116.29
Puerto Ayacucho|1470|5.66,-67.58
Gashua|1471|12.87,11.04
Les Cayes|1472|18.19,-73.75
Salerno|349|40.68,14.79
Savannakhet|1473|16.57,104.76
Munūf|954|30.47,30.93
Watford|30|51.66,-0.40
Guará|137|-15.81,-47.97
Giresun|1474|40.92,38.39
Xiazhen|27|34.80,117.11
Chaeryŏng-ni|659|38.74,125.23
Kastamonu|1475|41.38,33.78
Kanhangad|369|12.31,75.11
‘Ajlūn|1476|32.33,35.75
Derince|915|40.76,29.81
Sukawati|450|-8.49,115.05
Jagdalpur|315|19.08,82.02
Kuopio|1477|62.89,27.68
Bang Sue|58|13.81,100.53
Mailsi|11|29.80,72.17
Los Ángeles|1078|-37.47,-72.35
Haimen|4|23.19,116.61
Karabük|1478|41.20,32.63
Ntuzuma|87|-29.74,30.95
Tsuruoka|1006|38.72,139.82
Saint Peters|30|51.37,1.42
Barbacena|110|-21.23,-43.77
Uruma|852|26.38,127.86
Debre Tabor|627|11.85,38.02
Sakiet ed Daier|918|34.79,10.81
Nzega|862|-4.22,33.18
Abilene|131|32.45,-99.73
Ban Samae Dam|58|13.59,100.39
Shahecheng|49|36.94,114.51
Kumbo|683|6.20,10.67
Ottawa South|103|45.39,-75.69
Willemstad|1479|12.12,-68.89
Bălţi|1480|47.76,27.93
Dokri|17|27.37,68.10
Az Zulfī|74|26.30,44.82
Sultan Kudarat|252|7.23,124.26
Jagādhri|232|30.17,77.30
Huixquilucan|189|19.36,-99.35
Arapongas|156|-23.42,-51.42
Semnan|1280|35.58,53.39
León|876|42.60,-5.57
San Francisco de Macorís|1481|19.29,-70.25
Yushu|50|44.83,126.54
Yuanlin|35|23.96,120.58
Santa Tecla|1482|13.68,-89.28
Sorriso|495|-12.55,-55.71
Ciudad Valles|428|22.00,-99.01
Ouahigouya|1483|13.58,-2.42
Poblacion|93|14.38,121.03
Kashihara-shi|755|34.51,135.79
Ashmūn|954|30.30,30.98
Ağrı|1484|39.71,43.04
Leeuwarden|1485|53.20,5.81
Bến Tre|1301|10.24,106.38
Monza|235|45.58,9.27
New Mirpur City|426|33.15,73.75
Chía|465|4.86,-74.06
Olanchito|1486|15.48,-86.57
Targówek|178|52.29,21.05
Lecheng|4|25.13,113.35
Nancun|27|36.53,120.13
Marand|230|38.43,45.77
As Sinbillāwayn|492|30.88,31.46
Crawley|30|51.11,-0.18
Rudnyy|1125|52.97,63.11
Magangué|344|9.24,-74.75
Itaguaí|43|-22.85,-43.78
Bemowo|178|52.25,20.91
Metz|930|49.12,6.17
Jiupu|29|41.07,122.95
Dārjiling|65|27.03,88.27
Baoshan|22|46.57,131.39
Salvaleón de Higüey|1487|18.62,-68.71
Thaton|657|16.92,97.37
Kurichchi|64|10.96,76.97
Lumajang|95|-8.13,113.22
Ise|869|34.48,136.70
Hagonoy|607|14.83,120.73
Samandağ|714|36.08,35.98
Caraguatatuba|14|-23.62,-45.41
Birigui|14|-21.29,-50.34
Pinsk|792|52.12,26.07
Telde|739|27.99,-15.42
Indramayu|114|-6.33,108.32
Relizane|1488|35.74,0.56
Bordj el Kiffan|126|36.75,3.19
Manas|1489|40.94,72.99
Kirishima|511|31.74,130.76
Orizaba|670|18.85,-97.10
Luoyang|4|23.16,114.27
Toba Tek Singh|11|30.97,72.48
Honmachi|420|32.50,130.60
Wolfsburg|580|52.42,10.78
Umuarama|156|-23.77,-53.33
Niihama|583|33.96,133.31
Jiaohe|50|43.72,127.33
Igarassu|187|-7.83,-34.91
Dos Hermanas|444|37.28,-5.92
Tabuk|938|17.41,121.44
Dam Dam|65|22.63,88.42
Hoima|1090|1.43,31.35
Wuda|85|39.50,106.71
Az Zubayr|242|30.39,47.70
Beppu|614|33.28,131.50
Hardoī|102|27.39,80.13
Behbahān|378|30.60,50.24
Itatiba|14|-23.01,-46.84
Huangzhou|10|30.45,114.80
Puruliya|65|23.33,86.36
Ubon Ratchathani|1490|15.24,104.85
Virginia|539|-28.10,26.87
Brits|746|-25.63,27.78
Recklinghausen|317|51.61,7.20
Zhoucun|27|36.82,117.82
Cherkessk|1491|44.22,42.05
Haveli Lakha|11|30.45,73.69
Al Maḩmūdīyah|39|33.06,44.37
Maastricht|1492|50.85,5.69
Amherst|31|42.98,-78.80
Tekirdağ|1149|40.98,27.51
Shahr-e Ṣadrā|260|29.80,52.50
Victorville|79|34.54,-117.29
Burton upon Trent|30|52.81,-1.64
Calumpit|607|14.92,120.77
Lat Phrao|58|13.80,100.61
Göttingen|580|51.53,9.93
Titiwangsa|223|3.18,101.70
Phasi Charoen|58|13.71,100.44
Zābol|542|31.03,61.49
Kaya|1493|13.09,-1.08
Xiangcheng|48|25.47,100.56
Dharmavaram|177|14.41,77.72
Ādīgrat|637|14.28,39.46
Kotamobagu|634|0.74,124.31
Carora|262|10.17,-70.08
Vallejo|79|38.10,-122.26
Bhadreswar|65|22.82,88.34
Dorūd|824|33.49,49.06
Bern|1494|46.95,7.45
San Pedro de la Paz|1078|-36.84,-73.10
Nagaon|334|26.35,92.67
Lahti|1495|60.98,25.66
Vejalpur|45|22.69,73.56
Longshui|1|29.57,105.76
Siracusa|471|37.08,15.29
Mubende|185|0.56,31.39
Stara Zagora|1496|42.43,25.64
Ondjiva|1497|-17.07,15.73
Alberton|26|-26.27,28.12
Chikmagalūr|33|13.32,75.77
Ekibastuz|827|51.72,75.32
Algeciras|444|36.13,-5.45
Lafayette|760|30.22,-92.02
Lianhe|22|47.13,129.27
Chico|79|39.73,-121.84
Bhadrak|267|21.05,86.52
Bagé|217|-31.33,-54.11
North Stamford|1357|41.14,-73.54
Bergamo|235|45.70,9.67
Ruse|1498|43.85,25.95
Sawai Madhopur|94|26.02,76.34
Chơn Thành|254|11.43,106.64
Ambikāpur|315|23.12,83.20
Eunápolis|111|-16.38,-39.58
Apalit|607|14.95,120.77
Hartford|1357|41.76,-72.69
Bukittinggi|338|-0.31,100.37
Dolisie|1499|-4.20,12.67
Ejido|879|8.55,-71.24
Berkeley|79|37.87,-122.27
Nova Lima|110|-19.99,-43.85
Plaridel|607|14.89,120.86
West Palm Beach|322|26.72,-80.05
Kashiwara|755|34.45,135.77
Uruguaiana|217|-29.75,-57.09
Ikoma|755|34.68,135.70
Heilbronn|497|49.14,9.22
El Mourouj|1500|36.71,10.21
Ţūz Khūrmātū|1247|34.89,44.63
Trento|1501|46.07,11.12
Shahdad Kot|17|27.85,67.91
Catchiungo|509|-12.57,16.23
Ingolstadt|213|48.77,11.42
Lichuan|10|30.30,108.85
Bukit Bintang|223|3.15,101.71
La Concepción|174|10.62,-71.84
Ulm|497|48.40,9.99
Mandoli|18|28.70,77.31
San Carlos|1502|9.66,-68.59
Włocławek|821|52.65,19.07
Allentown|198|40.61,-75.49
Satara|13|17.69,73.99
Bao'an Centre|4|22.58,113.92
Charsadda|62|34.15,71.74
Fernando de la Mora|1060|-25.34,-57.52
Chūru|94|28.30,74.97
Perugia|1503|43.11,12.39
Gangāpur|94|26.47,76.72
Zhujing|0|30.90,121.16
Guelma|1504|36.46,7.43
Zhaoyuan|27|37.36,120.41
Nabatîyé et Tahta|1505|33.38,35.48
Rustaq|1506|23.39,57.42
Orekhovo-Zuyevo|1027|55.81,38.99
Gereida|529|11.28,25.14
Cabudwaaq|1507|6.25,46.22
Cheremushky|350|46.43,30.71
Madhyapur Thimi|226|27.68,85.39
Saint-Louis-de-Terrebonne|173|45.70,-73.79
Evansville|360|37.97,-87.56
Bonon|682|6.93,-6.05
Bottrop|317|51.52,6.93
Ghotki|17|28.00,69.32
Kwekwe|1313|-18.93,29.81
Malindi|1508|-3.22,40.12
Ban I Chang|1509|13.71,99.90
Rize|1510|41.02,40.52
Almirante Tamandaré|156|-25.32,-49.31
Palm Bay|322|28.03,-80.59
Ann|1228|19.80,94.05
Leiden|364|52.16,4.49
Thon Buri|58|13.72,100.49
Ajax|103|43.85,-79.03
Sambrial|11|32.48,74.35
Pescara|1511|42.46,14.20
Modakeke|476|7.38,4.26
Nobeoka|710|32.58,131.67
Silang|345|14.22,120.97
Amanfrom|155|5.54,-0.40
Marituba|215|-1.36,-48.34
Paulo Afonso|111|-9.41,-38.21
Moḩammad Shahr|225|35.76,50.92
Īẕeh|378|31.83,49.87
Nazilli|1289|37.92,28.32
Daitō|107|34.71,135.62
Hòa Cường|250|16.04,108.18
Lira|1237|2.25,32.90
Pforzheim|497|48.88,8.70
Salihli|1023|38.48,28.15
Port Dickson|750|2.52,101.80
Berkane|556|34.92,-2.32
Catanduva|14|-21.14,-48.97
Dordrecht|364|51.81,4.67
Battambang|1512|13.10,103.20
Offenbach|469|50.10,8.77
Kitami|154|43.80,143.89
Vĩnh Yên|695|21.31,105.60
Madhavaram|64|13.15,80.23
Cagua|628|10.19,-67.46
Fujairah|1513|25.12,56.34
Mandimba|916|-14.35,35.65
Reykjavík|1514|64.14,-21.90
Dohad|45|22.83,74.26
Cheltenham|30|51.90,-2.08
Huaraz|853|-9.53,-77.53
Santa Coloma de Gramenet|182|41.45,2.21
Santana|581|-0.04,-51.17
Araxá|110|-19.59,-46.94
Piraquara|156|-25.44,-49.07
Barshi|13|18.23,75.69
Bắc Quang|1515|22.48,104.87
Xunchang|2|28.45,104.71
Hưng Yên|1516|20.65,106.05
Miramar|516|22.36,-97.90
Bremerhaven|550|53.55,8.58
Queenstown|305|-31.90,26.88
Nanbin|1|30.00,108.11
Bandar-e Anzalī|513|37.47,49.46
Khlong Luang|1517|14.06,100.65
Ādilābād|42|19.67,78.54
Fargo|1518|46.88,-96.79
Brugge|563|51.21,3.22
Jhunjhunūn|94|28.13,75.40
Iguala de la Independencia|462|18.34,-99.54
Sarandi|156|-23.44,-51.87
Zomba|353|-15.39,35.32
Sepatan|114|-6.12,106.58
Malita|165|6.42,125.61
Zielona Góra|1519|51.94,15.51
Luodian|0|31.42,121.33
Jetpur|45|21.75,70.62
Uppal Kalan|42|17.41,78.56
São Lourenço da Mata|187|-8.00,-35.02
Maghāghah|911|28.65,30.84
Pita Kotte|473|6.89,79.90
Guiguinto|607|14.83,120.88
Gudivāda|177|16.44,81.00
Setúbal|1520|38.52,-8.89
Torrejón de Ardoz|89|40.46,-3.47
Aizu-Wakamatsu|769|37.49,139.95
Bama|295|11.52,13.69
Ilobu|476|7.84,4.49
Manolo Fortich|419|8.37,124.86
Itabira|110|-19.62,-43.23
Kiến An|116|20.81,106.63
Jandira|14|-23.53,-46.90
Guaratinguetá|14|-22.82,-45.19
San Rafael|1521|-34.62,-68.33
Shaoshan|92|27.92,112.52
Bārān|94|25.10,76.52
Narmadapuram|148|22.75,77.73
Amreli|45|21.60,71.21
Nakhon Pathom|1522|13.82,100.04
Manfalūţ|564|27.31,30.97
Kakegawa|396|34.77,138.02
Handa|129|34.88,136.93
Wushan|1|31.08,109.88
Abomey|1523|7.18,1.99
Sokodé|1524|8.98,1.13
Araguari|110|-18.65,-48.19
Tarnów|385|50.01,20.99
Bangkok Noi|58|13.76,100.48
Jalingo|1525|8.89,11.36
Saanich|459|48.55,-123.37
Ibanda|1090|-0.13,30.50
Nyíregyháza|1526|47.96,21.72
Sano|577|36.32,139.58
Karatsu|1048|33.44,129.97
Achinsk|299|56.27,90.50
Pudukkottai|64|10.38,78.82
Shunyi|3|40.12,116.65
Rotherham|30|53.43,-1.36
Ciudad de Villa de Álvarez|1307|19.27,-103.74
Rouiba|126|36.74,3.28
Banyuwangi|95|-8.23,114.36
Tebingtinggi|119|3.33,99.16
Tigwav|264|18.43,-72.87
Narasaraopet|177|16.23,80.05
Lisala|1326|2.15,21.52
Badin|17|24.66,68.84
Banfora|1527|10.64,-4.75
Punta Arenas|1528|-53.16,-70.91
Kadoma|1529|-18.33,29.92
Midsayap|291|7.19,124.53
Camboriú|456|-27.03,-48.65
Pyin Oo Lwin|270|22.04,96.46
Clearwater|322|27.97,-82.80
Himamaylan|620|10.10,122.87
Independence|616|39.09,-94.42
Heroica Guaymas|388|27.92,-110.90
Kedungwuni|179|-6.97,109.65
Ilebo|484|-4.33,20.59
Kristiansand|1530|58.15,8.00
Longjing|50|42.77,129.42
Kroonstad|539|-27.65,27.23
Remscheid|317|51.18,7.19
Billings|1531|45.78,-108.50
Möng Yang|1200|21.85,99.68
Čačak|253|43.89,20.35
Ann Arbor|475|42.28,-83.74
Los Baños|345|14.17,121.24
Duekoué|1025|6.74,-7.35
Higashikurume|23|35.75,139.51
Rishra|65|22.72,88.35
Pinhais|156|-25.44,-49.19
Kyzyl|1532|51.71,94.44
Cadiz|444|36.53,-6.29
Dąbrowa Górnicza|901|50.33,19.20
Passos|110|-20.72,-46.61
Fāqūs|667|30.73,31.80
Tacurong|291|6.69,124.68
Hōfu|961|34.05,131.57
Gabela|1134|-10.85,14.38
Funza|465|4.72,-74.21
Merauke|1533|-8.50,140.41
Baripāda|267|21.93,86.73
Kōnosu|243|36.07,139.52
Soreang|114|-7.03,107.52
Dinaig|252|7.17,124.21
Manp’o|1126|41.15,126.29
Muktsar|191|30.47,74.52
El Monte|79|34.07,-118.03
Tubarão|456|-28.47,-49.01
Forlì|721|44.22,12.04
Azamgarh|102|26.07,83.18
Santa Maria|137|-16.03,-48.03
Masaka|185|-0.33,31.73
Cờ Đỏ|212|10.09,105.43
Taldykorgan|1534|45.02,78.37
Gulin|2|28.04,105.81
Thung Khru|58|13.63,100.51
Barnāla|191|30.37,75.55
Yelahanka|33|13.10,77.60
Pattaya|1098|12.93,100.88
Chittorgarh|94|24.89,74.62
Chenggu|12|33.15,107.33
Orléans|1383|47.90,1.90
Rouen|1210|49.44,1.10
Tinsukia|334|27.49,95.36
Westminster|425|39.84,-105.04
Dasha|4|23.11,113.44
Yakeshi|85|49.28,120.73
Makumbako|1535|-8.85,34.83
Khargone|148|21.82,75.61
Mariara|190|10.30,-67.72
Digos|165|6.75,125.36
Tshilenge|397|-10.97,22.90
Aïn Beïda|1536|35.80,7.39
Shahre Jadide Andisheh|41|35.68,51.02
Breves|215|-1.68,-50.48
Alcobendas|89|40.55,-3.64
Kissidougou|1537|9.18,-10.10
San Tung Chung Hang|1538|22.28,113.94
Round Rock|131|30.51,-97.68
Noginsk|1027|55.86,38.45
Tinaquillo|1502|9.92,-68.30
Wilmington|347|34.24,-77.95
Cavite City|345|14.48,120.90
Formosa|208|-15.54,-47.33
Tandil|514|-37.33,-59.14
Zoetermeer|364|52.06,4.49
São Gonçalo do Amarante|358|-5.79,-35.33
Sri Jayewardenepura Kotte|473|6.88,79.91
Nasushiobara|577|36.98,140.07
Várzea Paulista|14|-23.21,-46.83
Baisha|1|29.06,106.12
Banī Mazār|911|28.49,30.81
Taunsa|11|30.70,70.65
Urasoe|852|26.26,127.73
Yelets|585|52.61,38.51
Suan Luang|58|13.73,100.65
Parla|89|40.24,-3.77
Mỹ Hào|1516|20.92,106.08
Anliu|4|23.70,115.68
Ribeirão Pires|14|-23.71,-46.41
Recanto das Emas|137|-15.91,-48.06
Chunga|136|-15.32,28.27
Bīshah|734|20.00,42.61
Novo-Peredelkino|19|55.65,37.34
Baidyabāti|65|22.78,88.33
Okigwe|551|5.83,7.35
Ar Rifā‘|1539|26.13,50.55
Kasese|1090|0.18,30.08
Tianfu|27|37.26,122.05
Arvada|425|39.80,-105.09
Otaru|154|43.19,141.00
Tayabas|345|14.03,121.59
Inkisi|674|-5.13,15.05
Iriga City|1203|13.43,123.41
Thornhill|103|43.81,-79.42
Vacoas|1540|-20.30,57.48
Beaumont|131|30.09,-94.10
Vlorë|1541|40.47,19.48
Sanxia|76|24.93,121.37
Provo|1107|40.23,-111.66
Tucuruí|215|-3.77,-49.68
Bastī|102|26.79,82.72
Peoria|113|40.69,-89.59
Ezeiza|514|-34.85,-58.52
Xiva|1368|41.39,60.36
Amasya|1542|40.65,35.83
Mendoza|1521|-32.89,-68.85
Balkh|569|36.76,66.90
Cubatão|14|-23.89,-46.43
Mingshui|27|36.72,117.50
Phong Điền|234|16.58,107.36
Nova Serrana|110|-19.88,-44.98
Wang Thonglang|58|13.79,100.61
Carlsbad|79|33.16,-117.35
Mandera|1543|3.94,41.86
Qiaotou|120|36.94,101.67
Gyumri|1544|40.79,43.85
Silopi|1419|37.24,42.46
Gangavati|33|15.43,76.53
Ambur|64|12.79,78.72
Tangará da Serra|495|-14.62,-57.49
Gorzów Wielkopolski|1519|52.73,15.23
Simões Filho|111|-12.78,-38.40
Giridih|238|24.19,86.31
Phool Nagar|11|31.20,73.95
Quezon|419|7.73,125.10
Aryanah|1306|36.86,10.19
Tungipara|20|22.90,89.90
Ichinoseki|892|38.92,141.13
Khenchela|1545|35.44,7.14
Khon Kaen|1546|16.45,102.83
Odessa|131|31.85,-102.37
Catalão|208|-18.17,-47.95
Tando Muhammad Khan|17|25.12,68.54
Springfield|113|39.80,-89.64
Somaroboro|747|-25.35,28.83
Guadalajara de Buga|123|3.90,-76.30
Pamanukan|114|-6.28,107.81
Codó|343|-4.46,-43.89
Pardīs|41|35.75,51.81
Pleiku|575|13.98,108.00
Downey|79|33.94,-118.13
Lower Hutt|740|-41.22,174.92
Yuyao|16|30.05,121.15
Rānyah|361|36.26,44.88
Hatsukaichi|274|34.35,132.33
Tung Chung|1538|22.29,113.94
Salto|1547|-31.39,-57.96
Siirt|1548|37.93,41.94
Zhaozhou|22|45.71,125.27
Punta Cardón|1010|11.66,-70.22
Akishima|23|35.72,139.38
Itacoatiara|135|-3.14,-58.44
Chililabombwe|453|-12.36,27.82
Rivière-des-Prairies–Pointe-aux-Trembles|173|45.64,-73.58
Worthing|30|50.82,-0.38
Navojoa|388|27.07,-109.44
Offa|302|8.15,4.72
Tobolsk|406|58.20,68.25
Tōkai|129|35.02,136.91
Wardha|13|20.74,78.60
Wansheng|1|28.96,106.93
Pattoki|11|31.02,73.85
Wayaobu|12|37.14,109.66
Hikone|796|35.25,136.25
Nagahama|796|35.38,136.27
Pingshan|4|22.99,114.71
Songyuan|50|45.13,124.83
Maba|4|24.68,113.60
Fujimino|243|35.90,139.52
Doncaster|30|53.52,-1.13
Bình Thủy|212|10.07,105.74
Dumaguete|333|9.31,123.31
Jaén|444|37.77,-3.79
Chengqiao|0|31.63,121.39
Chorzów|901|50.31,18.97
Louga|1549|15.62,-16.22
Hoàng Mai|398|19.27,105.72
Yaritagua|1133|10.08,-69.12
Shahdadpur|17|25.93,68.62
Itumbiara|208|-18.42,-49.22
Khwisero|163|0.17,34.59
Costa Mesa|79|33.64,-117.92
Jauharabad|11|32.29,72.28
Miami Gardens|322|25.94,-80.25
Bagrām|1550|34.97,69.27
Chesterfield|30|53.25,-1.42
North Peoria|113|40.72,-89.58
Shchyolkovo|1027|55.92,37.97
Al Fashn|936|28.82,30.90
Fairfield|79|38.25,-122.04
Guanabacoa|140|23.13,-82.30
Hammanskraal|746|-25.41,28.29
Ōshū|892|39.14,141.17
Taourirt|556|34.41,-2.90
Ţalkhā|492|31.05,31.38
Neili|35|24.97,121.26
Vihari|11|30.04,72.36
Taonan|50|45.33,122.78
Youkaichi|796|35.12,136.20
Kazo|243|36.12,139.60
Santa Lucía Cotzumalguapa|1318|14.34,-91.02
Jönköping|1551|57.78,14.16
Tadepalligudem|177|16.81,81.53
Haikou|48|24.78,102.58
Lansing|475|42.73,-84.56
Chanduasi|102|28.45,78.78
Bagaha|183|27.10,84.09
Nefteyugansk|877|61.10,72.60
Reutlingen|497|48.49,9.20
Upata|328|8.02,-62.41
Shaowu|66|27.34,117.48
Mengmao|48|24.00,97.86
Lawang|95|-7.84,112.69
Bouskoura|82|33.45,-7.65
Satu Mare|1552|47.80,22.86
Itanhaém|14|-24.18,-46.79
Kaiyuan|29|42.53,124.04
Kisii|1553|-0.68,34.77
Petržalka|677|48.12,17.13
Kāzerūn|260|29.62,51.65
Achalpur|13|21.26,77.51
Planaltina|208|-15.45,-47.61
Guanare|1198|9.04,-69.73
Wuzhishan|97|18.78,109.50
Rochester|697|44.02,-92.47
Gondal|45|21.96,70.80
Chichawatni|11|30.53,72.69
Farīdpur|20|23.61,89.84
Apopa|566|13.81,-89.18
Carmona|345|14.31,121.06
Laoag|1261|18.20,120.60
Elgin|113|42.04,-88.28
Dharashiv|13|18.18,76.04
Xigang|40|38.55,106.35
Chóngfú|16|30.53,120.43
Taipa|1554|22.16,113.56
Port Blair|1555|11.67,92.75
Minatitlán|670|18.00,-94.56
Esuk Oron|660|4.80,8.25
Atbara|1556|17.70,33.99
Vicenza|978|45.55,11.55
Ciudad Guzmán|219|19.70,-103.46
Ballarat|53|-37.57,143.85
Tocoa|1557|15.68,-86.00
West Jordan|1107|40.61,-111.94
Bagalkot|33|16.19,75.70
Lomas de Zamora|514|-34.76,-58.40
Yeoju|265|37.30,127.63
Dūmā|1558|33.57,36.40
Winterthur|694|47.51,8.72
Novokuybyshevsk|283|53.10,49.94
Bou Saâda|1424|35.21,4.17
Abnūb|564|27.27,31.15
Qūchān|132|37.11,58.51
Manacapuru|135|-3.30,-60.62
Kuningan|114|-6.98,108.48
Suriāpet|42|17.14,79.62
Kandy|1559|7.29,80.63
Zefta|515|30.71,31.24
Bangaon|65|23.05,88.83
Inglewood|79|33.96,-118.35
Kilis|1560|36.72,37.12
Terrebonne|173|45.70,-73.65
Set Ka Lay|68|16.81,96.11
Chelmsford|30|51.74,0.47
Chiquimula|1561|14.80,-89.55
Cileunyi|114|-6.94,107.75
Ashoknagar Kalyangarh|65|22.86,88.64
Mongu|1562|-15.25,23.13
Mulhouse|930|47.75,7.33
Al Fqih Ben Çalah|1114|32.50,-6.69
Pulilan|607|14.90,120.85
Beau Bassin-Rose Hill|1540|-20.23,57.47
Tuscaloosa|1110|33.21,-87.57
Sogamoso|1255|5.71,-72.93
Mbale|1563|1.08,34.18
Montreuil|141|48.86,2.44
Terni|1503|42.56,12.64
Deesa|45|24.26,72.18
Navadwīp|65|23.41,88.37
Maran|548|3.59,102.77
Nandurbar|13|21.37,74.24
Kasuga|194|33.53,130.46
Nsukka|336|6.86,7.40
Nguru|1471|12.88,10.46
Mabopane|26|-25.51,28.06
Namur|1160|50.47,4.87
Cambé|156|-23.28,-51.28
Encheng|4|22.19,112.30
Herzliya|665|32.17,34.83
Turhal|1444|40.39,36.08
Gò Vấp|8|10.82,106.68
Richardson|131|32.95,-96.73
Bokhtar|1112|37.84,68.78
Hadejia|1163|12.45,10.04
Zhuji|16|29.72,120.24
Perpignan|582|42.70,2.90
Lowell|466|42.63,-71.32
Lavras|110|-21.25,-45.00
São Pedro da Aldeia|43|-22.84,-42.10
Caen|1210|49.19,-0.36
Açailândia|343|-4.95,-47.50
Borāzjān|1278|29.27,51.22
Yenangyaung|1465|20.47,94.87
Gresham|467|45.50,-122.43
Antioch|79|38.00,-121.81
Paulínia|14|-22.76,-47.15
Manzini|1564|-26.50,31.38
St. John's|1565|47.56,-52.71
Masindi|1090|1.67,31.71
Matsutō|626|36.52,136.57
Cambridge|466|42.38,-71.11
Kuchlagh|201|30.35,66.94
Sultānpur|102|26.26,82.07
Delhi Cantonment|18|28.60,77.13
Firozpur|191|30.93,74.61
Bayugan|860|8.76,125.77
High Point|347|35.96,-80.01
Datun|28|34.81,116.90
Manchester|1566|43.00,-71.45
Bāneh|784|36.00,45.89
Gulshan|20|23.79,90.41
Kresek|114|-6.13,106.38
Bender|1567|46.83,29.48
Mbombela|747|-25.48,30.97
Sembawang Estate|52|1.45,103.83
Gabès|1568|33.88,10.10
Orkney|746|-26.98,26.67
Qingnian|27|36.84,115.71
Temecula|79|33.49,-117.15
Lucapa|1009|-8.42,20.74
Qal‘at Sukkar|538|31.86,46.07
An Nu‘mānīyah|856|32.56,45.41
Kufa|610|32.05,44.44
Ressano Garcia|277|-25.44,32.00
Noyabrsk|1569|63.19,75.44
Sengerema|296|-2.67,32.65
Bataysk|290|47.14,39.76
Pisa|756|43.71,10.40
Linshui|49|36.42,114.20
Kamagaya|327|35.77,140.00
Sutton Coldfield|30|52.57,-1.82
Hailun|22|47.45,126.92
Maramag|419|7.76,125.01
Kecskemét|1570|46.91,19.69
Seversk|525|56.60,84.89
Ciamis|114|-7.33,108.35
Murrieta|79|33.55,-117.21
Brovary|1130|50.51,30.79
Santo Antônio de Jesus|111|-12.97,-39.26
Lak Si|58|13.89,100.58
Wakefield|30|53.68,-1.50
Centennial|425|39.58,-104.88
Shilong|4|23.11,113.85
Richmond|79|37.94,-122.35
Thới Lai|212|10.07,105.56
Vilhena|546|-12.74,-60.15
Pandit Deen Dayal Upadhyaya Nagar|102|25.28,83.12
Didao|22|45.35,130.84
Arsuz|714|36.41,35.89
Pelabuhanratu|114|-6.99,106.55
Marugame|689|34.28,133.78
Habikino|107|34.55,135.59
Arzamas|257|55.40,43.84
Phalaborwa|940|-23.94,31.14
Walthamstow|30|51.59,-0.02
Pueblo|425|38.25,-104.61
Ijebu-Igbo|422|6.97,4.00
Sergiyev Posad|1027|56.31,38.14
Talisay|620|10.74,122.97
San Juan|1438|-31.54,-68.53
Sehore|148|23.20,77.08
Jianchang|127|27.56,116.64
Hulan|22|45.89,126.58
Matagalpa|1571|12.93,-85.92
Khlong Toei|58|13.71,100.58
Leninsk-Kuznetsky|537|54.66,86.17
Kamyanets-Podilskyi|931|48.68,26.59
Kiryū|749|36.40,139.33
Handeni|725|-5.43,38.02
Balombo|541|-12.35,14.77
Thunder Bay|103|48.38,-89.25
Iwatsuki|243|35.96,139.70
Pearland|131|29.56,-95.29
Dehui|50|44.54,125.69
Pangkalanbuun|845|-2.68,111.63
Waterbury|1357|41.56,-73.05
Greeley|425|40.42,-104.71
Boulogne-Billancourt|141|48.84,2.24
Warīsān|80|25.17,55.41
Kalisz|559|51.76,18.09
Baia Mare|1572|47.66,23.57
Coronel Fabriciano|110|-19.52,-42.63
Mascara|1573|35.40,0.14
Maranguape|122|-3.89,-38.69
Uromi|172|6.70,6.33
Katumba|554|-9.23,33.62
Móng Cái|948|21.52,107.97
Kanpur Cantonment|102|26.46,80.38
Komatsu|626|36.40,136.45
West Covina|79|34.07,-117.94
Enterprise|477|36.03,-115.24
Bānsbāria|65|22.95,88.40
Girón|518|7.07,-73.17
Baghlān|1574|36.13,68.71
Muriaé|110|-21.13,-42.37
Hanjia|1|29.30,108.16
Trincomalee|1575|8.58,81.23
Santiago|1274|16.69,121.55
Taibai|1|30.82,108.36
Dagenham|30|51.55,0.17
Xuyong|2|28.17,105.43
North Charleston|1379|32.85,-79.97
Sohar|1396|24.35,56.71
Nehe|22|48.48,124.87
Abu Gharaq|640|32.53,44.34
Oktyabrsky|293|54.48,53.47
Tadpatri|177|14.91,78.01
Birnin Kebbi|1576|12.45,4.20
Santa Cruz|345|14.28,121.42
Everett|399|47.98,-122.20
An Nuhūd|1577|12.70,28.43
Ŭllyul|1083|38.51,125.19
Hadera|908|32.44,34.90
Rijeka|1578|45.33,14.44
Douliu|35|23.71,120.54
Luis Eduardo Magalhães|111|-12.09,-45.79
Catbalogan|977|11.78,124.89
College Station|131|30.63,-96.33
As Salţ|1341|32.04,35.73
Mishima|396|35.12,138.92
Baía Farta|541|-12.60,13.20
Jalpāiguri|65|26.52,88.73
Jalai Nur|85|49.45,117.70
Tajimi|708|35.32,137.13
Castelar|514|-34.65,-58.64
Pompano Beach|322|26.24,-80.12
Coronel|1078|-37.03,-73.14
Bacabal|343|-4.23,-44.78
Novo Gama|208|-16.06,-48.04
Dusit|58|13.78,100.52
Pishin|201|30.58,66.99
Mandurah|124|-32.53,115.72
Basingstoke|30|51.26,-1.09
Bandırma|1033|40.35,27.98
Maidstone|30|51.27,0.52
Tieli|22|46.98,128.05
Umm Qaşr|242|30.04,47.92
Butterworth|1065|5.40,100.36
Shaping|4|22.77,112.96
Labé|1579|11.32,-12.28
Chālūs|985|36.66,51.42
Koszalin|720|54.19,16.17
Bolzano|1501|46.49,11.34
South Fulton|584|33.59,-84.67
Ubá|110|-21.12,-42.94
Sherpur|1070|25.02,90.02
Obninsk|802|55.11,36.61
Girardot City|465|4.30,-74.81
Koblenz|1080|50.35,7.58
Itaperuna|43|-21.20,-41.89
Siegen|317|50.87,8.02
Mangalagiri|177|16.43,80.57
Taquara|43|-22.93,-43.38
Thohoyandou|940|-22.95,30.48
As Suwayq|1396|23.85,57.44
Norwalk|79|33.90,-118.08
Yên Vinh|398|18.67,105.67
Mitrovicë|1580|42.88,20.87
Yevpatoriya|808|45.20,33.37
Pati|179|-6.76,111.04
Elista|1581|46.31,44.26
Dera Murad Jamali|201|28.55,68.22
Taungoo|1020|18.94,96.43
Bedford|30|52.13,-0.47
Bagong Silangan|93|14.71,121.11
Kangnyŏng|1083|37.91,125.51
Catia La Mar|1582|10.61,-67.03
Boulder|425|40.01,-105.27
Anning|48|24.92,102.48
Ituiutaba|110|-18.97,-49.46
Rayong|1583|12.68,101.26
Sirte|1584|31.21,16.59
Kotri|17|25.37,68.31
Cherëmushki|19|55.66,37.56
Broken Arrow|446|36.05,-95.79
Daly City|79|37.71,-122.46
Cikarang|114|-6.26,107.15
Arlit|1350|18.74,7.39
Bahārestān|204|32.49,51.77
Ba Đồn|1281|17.75,106.42
Ranebennur|33|14.62,75.63
Longjiang|22|47.34,123.20
Hwado|265|37.65,127.31
Buhe|10|30.29,112.23
Hammamet|1585|36.40,10.62
Pindiga|535|9.98,10.95
Berdyansk|431|46.76,36.79
Toufen|35|24.69,120.91
Mīāneh|230|37.42,47.72
Dakhla|1175|23.68,-15.96
Paniqui|607|15.67,120.58
Novotroitsk|531|51.20,58.31
Bergisch Gladbach|317|50.99,7.13
Rangamati|77|22.64,92.19
Alchevsk|716|48.47,38.80
Sơn La|1336|21.33,103.92
Mingachevir|1586|40.76,47.06
Legnica|449|51.21,16.16
Drammen|1587|59.74,10.20
Pare|95|-7.77,112.20
Tokoza|26|-26.36,28.13
Balsas|343|-7.53,-46.04
Sydney|622|46.14,-60.18
Derbent|508|42.07,48.29
Xinghua|28|32.94,119.83
Khurja|102|28.25,77.86
Mati|165|6.96,126.22
Arjawinangun|114|-6.65,108.41
Le Plateau-Mont-Royal|173|45.53,-73.58
Funchal|1588|32.67,-16.93
Kishanganj|183|26.10,87.96
Yautepec|805|18.88,-99.07
Jataí|208|-17.88,-51.72
Azare|438|11.67,10.19
Nantou|35|23.92,120.66
Ipojuca|187|-8.40,-35.06
Lahad Datu|593|5.02,118.33
Subulussalam|953|2.66,97.88
Paragominas|215|-3.00,-47.35
Bukama|1159|-9.20,25.85
Ponnāni|369|10.77,75.93
Tanza|93|14.68,120.94
Inzai|327|35.83,140.16
Bhairab Bāzār|20|24.05,90.98
Hindaun|94|26.73,77.04
Jamālpur|183|25.31,86.49
Abū Tīj|564|27.05,31.32
Coatepeque|1225|14.70,-91.86
Baraki|126|36.67,3.10
Robāţ Karīm|41|35.48,51.08
'Ākra|184|36.73,43.88
Sandy Springs|584|33.92,-84.38
Burbank|79|34.18,-118.31
Taling Chan|58|13.78,100.46
San Justo|514|-34.68,-58.56
Hòa Bình|695|20.82,105.34
Saint-Paul|1324|-21.01,55.27
Ourense|887|42.34,-7.86
Nāgaur|94|27.20,73.73
Riacho Fundo II|137|-15.90,-48.05
Green Bay|534|44.52,-88.02
Mityana|185|0.42,32.02
Jizan|1058|16.89,42.55
Texcoco de Mora|189|19.51,-98.88
Bang Bon|58|13.66,100.40
Nikopol|329|47.57,34.39
Santa Maria|79|34.95,-120.44
San Francisco De Borja|1214|-12.09,-77.00
Yidu|27|36.77,118.42
Nancy|930|48.68,6.18
Kuala Krai|528|5.53,102.20
Zhonghe|1|28.45,108.99
Puyang Chengguanzhen|44|35.71,115.03
Ikeda|107|34.82,135.43
Waterloo|103|43.47,-80.52
Ambala Sadar|232|30.34,76.86
Chinautla|324|14.70,-90.50
Salzgitter|580|52.16,10.42
Ville-Marie|173|45.50,-73.57
Bhiwadi|94|28.21,76.86
Būndi|94|25.44,75.64
Miryalaguda|42|16.87,79.56
Daxing|3|39.74,116.33
Assis|14|-22.66,-50.41
Santa Cruz do Capibaribe|187|-7.96,-36.20
Yezhou|10|30.60,109.72
Hidalgo del Parral|211|26.93,-105.67
Saijō|583|33.92,133.18
Jena|1099|50.93,11.59
Wichita Falls|131|33.91,-98.49
Brantford|103|43.13,-80.27
Gera|1099|50.88,12.08
Tuyên Quang|1515|21.82,105.21
Al Fāw|242|29.97,48.47
Angoche|404|-16.23,39.91
Depok|744|-7.76,110.43
Toride|946|35.90,140.08
Mostar|437|43.34,17.81
Mazyr|591|52.04,29.22
Kamloops|459|50.67,-120.32
Mazabuka|1235|-15.86,27.75
Lakeland|322|28.04,-81.95
Zhezqazghan|1589|47.79,67.71
Pailou|1|30.80,108.39
Lo Prado|60|-33.44,-70.73
Tizi Ouzou|1590|36.71,4.05
Pulandian|29|39.40,121.97
Helsingborg|761|56.05,12.69
Abreu e Lima|187|-7.91,-34.90
Kot Addu|11|30.47,70.97
Bouaflé|682|6.99,-5.74
Kara|1591|9.55,1.19
Clovis|79|36.83,-119.70
Kafue|136|-15.77,28.18
Campo Mourão|156|-24.04,-52.38
Salaqi|85|40.54,110.51
Kalulushi|453|-12.84,28.09
Lewisville|131|33.05,-96.99
Oued Zem|1114|32.86,-6.57
Weldiya|627|11.83,39.59
Soyībug|229|34.08,74.71
Kiselëvsk|537|53.99,86.66
Jishu|50|44.32,126.80
El Kelaa des Srarhna|323|32.05,-7.41
Séguéla|1592|7.96,-6.67
Ourinhos|14|-22.98,-49.87
Totonicapán|1593|14.91,-91.36
Ad-Damir|1556|17.60,33.97
Jagtiāl|42|18.79,78.92
Woking|30|51.32,-0.56
Roorkee|571|29.87,77.89
Edéa|239|3.80,10.13
Yuxi|48|24.36,102.54
Lincoln|30|53.23,-0.54
Poá|14|-23.53,-46.34
Bashan|127|27.77,116.05
Nkpor|202|6.15,6.83
Berbérati|1594|4.26,15.79
Sangla Hill|11|31.72,73.38
Tongren|120|35.51,102.02
Tyler|131|32.35,-95.30
Male|1595|4.18,73.51
El Cajon|79|32.79,-116.96
Piacenza|721|45.05,9.69
Gardez|1596|33.60,69.23
Zhanaozen|1358|43.34,52.86
Gangu Chengguanzhen|72|34.74,105.33
Teziutlan|180|19.82,-97.36
Kolda|1597|12.89,-14.94
Udgīr|13|18.39,77.12
San Mateo|79|37.56,-122.33
Viseu|1598|40.66,-7.91
Nagda|148|23.46,75.42
Moers|317|51.45,6.63
Brandon|322|27.94,-82.29
Buzău|1599|45.15,26.83
Reus|182|41.16,1.11
Prabumulih|170|-3.43,104.23
Itabaiana|455|-10.69,-37.43
Francistown|1600|-21.17,27.51
Isehara|81|35.40,139.31
Queluz|579|38.76,-9.25
Betūl|148|21.90,77.90
Chikushino-shi|194|33.50,130.52
Turgutlu|1023|38.50,27.70
Lida|759|53.88,25.30
Taitung|35|22.76,121.14
San|1135|13.30,-4.90
Jahānābād|183|25.21,84.99
Lethbridge|245|49.70,-112.82
Velikiye Luki|1123|56.34,30.54
Kashipur|571|29.21,78.96
Rialto|79|34.11,-117.37
West Bromwich|30|52.52,-1.99
Ghazīpur|102|25.58,83.59
Tanjung Pandan|1068|-2.73,107.63
Ikere-Ekiti|661|7.50,5.23
Hildesheim|580|52.15,9.95
Kharian|11|32.82,73.89
Bendigo|53|-36.76,144.28
Rantauprapat|119|2.10,99.83
Nkayi|1601|-4.18,13.29
Amaravati|177|16.51,80.52
Pārsābād|699|39.65,47.92
Lahān|951|26.72,86.48
Liberec|1602|50.77,15.06
Nagapattinam|64|10.76,79.84
Qurayyat|1455|31.33,37.34
Buxar|183|25.58,83.98
Portmore|1367|17.97,-76.89
Santa Rosa|1603|-36.62,-64.29
Palma Soriano|540|20.21,-75.99
Pushkino|1027|55.99,37.83
Khushāb|11|32.30,72.35
Lafiagi|302|8.85,5.42
Caieiras|14|-23.36,-46.74
Xincheng|75|41.71,82.93
Pasrur|11|32.26,74.66
Belawan|119|3.78,98.68
Pano Aqil|17|27.86,69.11
Piatra Neamţ|1604|46.92,26.33
Cabudare|262|10.03,-69.26
Erlangen|213|49.59,11.01
Tepexpan|189|19.61,-98.94
Tivaouane|851|14.95,-16.82
Entebbe|185|0.06,32.48
Davenport|1115|41.52,-90.58
Darnah|1605|32.77,22.64
Dayrūţ|564|27.56,30.81
Edison|914|40.52,-74.41
Curicó|1171|-34.98,-71.24
Kangsŏn|659|38.94,125.58
La Vega|1606|19.22,-70.53
Shāhzādpur|409|24.18,89.60
Tulancingo|981|20.08,-98.37
Yono|243|35.88,139.63
Apatzingán|416|19.09,-102.36
Hillsboro|467|45.52,-122.99
Mormugao|1607|15.39,73.81
Seoni|148|22.09,79.55
Shabqadar|62|34.22,71.55
Sabanalarga|271|10.63,-74.92
Jishou|92|28.32,109.73
Ngong|1254|-1.35,36.67
Francisco Beltrão|156|-26.08,-53.05
Sebeta|638|8.92,38.62
Artëm|502|43.36,132.19
Tsuyama|427|35.05,134.00
Limerick|1076|52.66,-8.62
Aurangābād|183|24.75,84.37
Lampa|60|-33.29,-70.88
Sungai Penuh|483|-2.06,101.39
Ukhta|1015|63.57,53.69
Japeri|43|-22.64,-43.65
Nakhon Si Thammarat|1608|8.43,99.97
Shuifu|48|28.63,104.41
Kani|708|35.40,137.06
Ōnojō|194|33.54,130.48
Kot Radha Kishan|11|31.17,74.10
Al Jumayl|1436|32.85,12.06
Maldonado|1609|-34.90,-54.95
Venlo|1492|51.37,6.17
Mairiporã|14|-23.32,-46.59
Novara|372|45.45,8.62
Shūshtar|378|32.05,48.85
Al-Musayab|640|32.78,44.29
Parintins|135|-2.63,-56.74
Hedong|4|23.92,115.78
Hinganghāt|13|20.55,78.84
Zonguldak|1610|41.45,31.79
Iğdır|1611|39.92,44.05
Kawachi-Nagano|107|34.44,135.58
Eastbourne|30|50.77,0.28
Dhamtari|315|20.71,81.55
Delta|459|49.09,-123.05
Orsha|765|54.51,30.40
Worcester|30|52.19,-2.22
Las Cruces|532|32.31,-106.78
Székesfehérvár|1612|47.19,18.41
Lagarto|455|-10.92,-37.65
Bath|30|51.38,-2.36
Sidi Slimane|186|34.26,-5.93
Leme|14|-22.19,-47.39
Iida|751|35.52,137.82
Los Puertos de Altagracia|174|10.71,-71.52
South Bend|360|41.68,-86.25
Kansk|299|56.20,95.72
Chilliwack|459|49.17,-121.95
Queenstown Estate|52|1.29,103.80
Argenteuil|141|48.95,2.25
Khanty-Mansiysk|877|61.00,69.03
Isulan|291|6.63,124.61
Mbaké|292|14.79,-15.91
Pavlohrad|329|48.53,35.87
Burayu|638|9.04,38.66
Chilakalūrupet|177|16.09,80.17
Malappuram|369|11.04,76.08
Ébolowa|1613|2.90,11.15
Dartmouth|622|44.67,-63.58
Orihuela|382|38.08,-0.94
Sangju|598|36.42,128.16
Perling|367|1.48,103.68
Albany|31|42.65,-73.76
São Cristóvão|455|-11.01,-37.21
Medina Estates|155|5.67,-0.16
Chakwal|11|32.93,72.85
Ngã Bảy|212|9.81,105.82
Gillingham|30|51.39,0.55
Suruç|649|36.98,38.43
Huacheng|4|24.07,115.61
Ocaña|401|8.24,-73.36
Hồng Ngự|945|10.80,105.35
Daoukro|929|7.06,-3.96
Tokuyama|961|34.05,131.82
Ţimā|956|26.91,31.43
Donghae City|814|37.54,129.11
Standerton|747|-26.93,29.24
Kanoya|511|31.38,130.85
Mokopane|940|-24.19,29.01
Dikirnis|492|31.09,31.59
New Bedford|466|41.64,-70.93
Lāhījān|513|37.20,50.01
Leuven|563|50.88,4.70
Mezhdurechensk|537|53.69,88.06
Bānswāra|94|23.54,74.44
Jolo|252|6.05,121.00
Elbasan|1614|41.11,20.08
Ijok|380|3.32,101.40
Vista|79|33.20,-117.24
Davie|322|26.06,-80.23
Errachidia|1615|31.93,-4.43
Twifu Praso|1119|5.61,-1.55
Red Deer|245|52.27,-113.80
Solikamsk|326|59.67,56.74
El Progreso|1486|15.40,-87.80
Chirmiri|315|23.19,82.35
Barra do Piraí|43|-22.47,-43.83
Chikusei|946|36.32,139.98
Sungailiat|1068|-1.85,106.12
Arezzo|756|43.46,11.88
Calasiao|1261|16.01,120.36
Glazov|472|58.14,52.66
Rosarito|160|32.36,-117.05
Kallithéa|457|37.95,23.70
Ahar|230|38.48,47.07
Juan Díaz|703|9.04,-79.44
Yên Bái|1435|21.72,104.91
Grogol|179|-7.60,110.82
Nāḩiyat al Iskandarīyah|640|32.89,44.35
Puerto Barrios|1616|15.73,-88.60
Bakwa|984|4.13,27.40
Itārsi|148|22.61,77.76
Votuporanga|14|-20.42,-49.97
Si Maha Phot|1394|13.97,101.51
Hà Tiên|633|10.38,104.49
Masjed Soleymān|378|31.94,49.30
Los Rastrojos|262|10.03,-69.24
Vasco da Gama|1607|15.40,73.82
Torbat-e Jām|132|35.24,60.62
Thākurgaon|312|26.03,88.47
Barakaldo|790|43.30,-2.99
Ermelo|747|-26.53,29.98
Klagenfurt am Wörthersee|1617|46.62,14.31
Linxi|49|39.71,118.45
Tiébo|292|14.63,-16.23
Gangtok|1618|27.33,88.61
Datia|148|25.67,78.46
Sakado|243|35.96,139.39
Sakata|1006|38.92,139.85
Ust’-Ilimsk|491|58.00,102.66
Girona|182|41.98,2.82
Renton|399|47.48,-122.22
Chust|430|41.00,71.24
Kalmunai|1575|7.41,81.83
Udine|1140|46.07,13.24
Xinzhai|27|36.40,118.62
Phagwāra|191|31.22,75.77
Izumisano|107|34.42,135.32
Trier|1080|49.76,6.64
Ginowan|852|26.26,127.76
Inda Silasē|637|14.10,38.28
Negara|450|-8.36,114.62
Caçapava|14|-23.10,-45.71
Qaşr Bin Ghashīr|246|32.68,13.18
Renala Khurd|11|30.88,73.60
Punta Cana|1487|18.58,-68.40
Roanoke|644|37.27,-79.94
Yanjia|1|29.83,107.00
Kangding|2|30.00,101.96
Suifenhe|22|44.40,131.15
Airoli|13|19.15,73.00
Shahrak-e Pardīsān|355|34.56,50.80
P’yŏngsŏng|659|39.25,125.87
Tājūrā’|246|32.88,13.35
Sentul|223|3.18,101.68
Seri Manjung|410|4.20,100.67
Bandar Mahkota Cheras|380|3.05,101.80
Alasia|7|6.47,3.17
Raja Jang|11|31.22,74.25
Model Town|11|31.48,74.33
Subotica|1108|46.10,19.67
Nyagatare|1619|-1.30,30.32
Sabt Alalayah|734|19.58,41.96
Sakiet ez Zit|918|34.80,10.76
al-Yarmūk|200|33.47,36.30
Jaramānā|1558|33.49,36.35
Qincheng|127|27.21,116.53
Luckeesarai|183|25.18,86.09
Menghuan|48|24.44,98.58
Śródmieście|178|52.23,21.02
Hāgere Hiywet|638|8.98,37.85
San Angelo|131|31.46,-100.44
Kambove|134|-10.87,26.60
Bislig|860|8.22,126.32
Xixiang|12|32.99,107.76
Dipalpur|11|30.67,73.65
Kenosha|534|42.58,-87.82
Nabire|1377|-3.36,135.50
Chanthaburi|1620|12.61,102.10
Niagara Falls|103|43.10,-79.07
Andria|854|41.23,16.30
Tucupita|1621|9.06,-62.05
Clinton Township|475|42.59,-82.92
Shikohābād|102|27.11,78.59
Villa de Cura|628|10.04,-67.49
Al Jammālīyah|492|31.18,31.86
San Chaung|68|17.10,96.10
Wangkui|22|46.83,126.48
Columbia|517|39.24,-76.84
Zelenodolsk|261|55.84,48.52
Al Qūşīyah|564|27.44,30.82
Dschang|748|5.44,10.05
Hwasŏng|830|41.26,129.49
Myŏnggan-dong|830|41.14,129.49
Dhahran|259|26.29,50.11
Santiago de Compostela|887|42.88,-8.55
Roubaix|1029|50.69,3.17
Manbij|145|36.53,37.95
Olomouc|1622|49.60,17.25
Novoshakhtinsk|290|47.76,39.93
Erie|198|42.13,-80.09
Kāsganj|102|27.81,78.65
Šiauliai|1623|55.93,23.32
Hualien City|35|23.98,121.60
Meihekou|50|42.53,125.68
Kfar Saba|947|32.17,34.91
Santander de Quilichao|847|3.01,-76.48
Xinle|49|38.35,114.69
Acharnés|457|38.08,23.73
Qubo Saeed Khan|17|27.87,67.71
Mafinga|1150|-8.30,35.29
Taman Melawati|380|3.21,101.75
Minyā al Qamḩ|667|30.52,31.35
Bang Rak|58|13.73,100.52
Burao|1624|9.52,45.53
Bam|522|29.11,58.36
Manavgat|240|36.79,31.44
Guercif|279|34.23,-3.35
Khambhāt|45|22.32,72.62
Tourcoing|1029|50.72,3.16
Kandhkot|17|28.25,69.18
Saku|751|36.22,138.48
Bhola|1152|22.69,90.64
Talara|486|-4.58,-81.27
Riberalta|1625|-11.01,-66.05
Linghe|27|36.36,119.08
Siverskodonetsk|716|48.94,38.49
Morón|514|-34.65,-58.62
Zárate|514|-34.10,-59.02
Portsmouth Heights|644|36.82,-76.37
Kohima|1413|25.67,94.11
Choma|1235|-16.81,26.99
Xingcheng|29|40.62,120.72
Paoy Paet|1626|13.66,102.56
Pandharpur|13|17.68,75.33
Kapurthala Town|191|31.38,75.38
Itoshima|194|33.54,130.18
Burzaco|514|-34.83,-58.40
Sarapul|472|56.48,53.80
Zwickau|530|50.73,12.49
Kontagora|676|10.40,5.47
Corumbá|351|-19.01,-57.65
Kaiserslautern|1080|49.44,7.77
Soma|1023|39.19,27.61
Thimphu|1627|27.47,89.64
Bocaue|607|14.80,120.93
Votkinsk|472|57.05,53.99
Caldas Novas|208|-17.74,-48.63
Spring Hill|322|28.48,-82.53
São Sebastião|137|-15.90,-47.78
Słupsk|605|54.46,17.03
Ponta Porã|351|-22.54,-55.73
Renqiu|49|38.71,116.10
Mahuva|45|21.09,71.77
Cárdenas|1361|23.04,-81.21
Bridgetown|1628|13.11,-59.62
Compton|79|33.90,-118.22
Serov|216|59.60,60.59
Habboûch|1505|33.41,35.48
Phong Điền|212|10.00,105.67
Xinshi|10|31.05,113.14
Vĩnh Thạnh|212|10.22,105.40
League City|131|29.51,-95.09
Flint|475|43.01,-83.69
Silvassa|1629|20.27,73.00
Al Qaţīf|259|26.57,50.01
Kōnan|129|35.33,136.87
Guaíba|217|-30.11,-51.33
Balāngīr|267|20.70,83.49
Lagos de Moreno|219|21.36,-101.93
Chengzihe|22|45.34,131.00
Thayetmyo|1465|19.32,95.18
Xishan|92|27.67,113.50
Allen|131|33.10,-96.67
Barika|896|35.39,5.37
Aïn Oussera|960|35.45,2.91
Balashov|374|51.55,43.17
Arsi Negele|638|7.35,38.67
Dukuhturi|179|-6.90,109.08
Iguatu|122|-6.36,-39.30
Fasā|260|28.94,53.65
Saint-Jean-sur-Richelieu|173|45.31,-73.26
Nawāda|183|24.89,85.54
Lugo|887|43.01,-7.56
Bhilai Charoda|315|21.22,81.46
Mīnāb|777|27.13,57.09
Dar‘ā|1630|32.62,36.10
Shāmli|102|29.45,77.31
Chitose|154|42.82,141.65
Yeyuan|27|36.42,118.50
Trelew|1390|-43.25,-65.31
Zheleznogorsk|650|52.34,35.36
Kâhta|890|37.79,38.62
Valença|111|-13.37,-39.07
Santa Cruz de Yojoa|392|14.98,-87.89
Dorchester|466|42.30,-71.07
Erdenet|1631|49.03,104.08
Hyesan-dong|1188|41.40,128.19
Temixco|805|18.85,-99.22
Namalombwe|136|-15.39,28.19
Asan|461|36.78,127.00
Catarman|977|12.50,124.64
Jharsuguda|267|21.86,84.01
Gò Công|945|10.37,106.67
Guanhu|28|34.43,118.00
Itaúna|110|-20.08,-44.58
Sādatpur Gujran|18|28.73,77.25
Oulad Teïma|436|30.39,-9.21
Jiudian|27|36.99,120.20
Gambēla|1632|8.25,34.58
Chalisgaon|13|20.46,75.02
Rochdale|30|53.62,-2.16
Aguachica|601|8.31,-73.62
Jérémie|1633|18.65,-74.12
Xinxing|72|34.78,105.32
Parand|41|35.47,50.98
Rio Largo|311|-9.48,-35.85
Pyinmana|341|19.74,96.21
Villupuram|64|11.94,79.49
Amalner|13|21.04,75.06
Kuje|112|8.88,7.23
Luján|514|-34.57,-59.11
Swabi|62|34.12,72.47
Deventer|1333|52.26,6.16
Villa Alemana|811|-33.05,-71.37
Brikama|1634|13.27,-16.65
Bayeux|383|-7.12,-34.93
Tellicherry|369|11.75,75.49
Naxçıvan|1635|39.21,45.41
Zhukovsky|1027|55.60,38.12
Kameoka|222|35.00,135.58
Mission Viejo|79|33.60,-117.67
Pará de Minas|110|-19.86,-44.61
Cesena|721|44.14,12.24
Manjeri|369|11.12,76.12
Munakata|194|33.80,130.56
Messaad|960|34.15,3.50
Escalante|620|10.84,123.50
Molenbeek-Saint-Jean|319|50.85,4.31
Fangshan|3|39.69,116.00
Chimaltenango|1636|14.66,-90.82
Magway|1465|20.15,94.93
Tumbes|1637|-3.56,-80.44
Dijkot|11|31.22,73.00
Kars|1638|40.60,43.09
Quvasoy|880|40.30,71.98
Beshariq|880|40.44,70.61
Bekobod|1194|40.22,69.27
Jinniu|48|25.80,100.57
Caotun|35|23.98,120.69
Ariquemes|546|-9.91,-63.04
Vacaville|79|38.36,-121.99
Grand-Bassam|1433|5.21,-3.74
Binga|1326|2.37,20.50
Yasuj|1639|30.67,51.59
Villa Mercedes|1265|-33.68,-65.46
Ben Guerir|323|32.24,-7.95
Wabu|265|37.59,127.22
Ventura|79|34.28,-119.29
Khurarianwala|11|31.50,73.27
Houzhen|27|36.99,118.97
Dogonbadan|1639|30.36,50.80
Sumber|114|-6.76,108.48
Highlands Ranch|425|39.55,-104.97
Lawton|446|34.61,-98.39
Azimpur|20|23.73,90.39
Schwerin|1170|53.63,11.41
Beaverton|467|45.49,-122.80
Jaworzno|901|50.21,19.27
Zhudong|35|24.73,121.09
Gongguan|47|21.80,109.60
Pouytenga|1640|12.25,-0.43
Estelí|1641|13.09,-86.36
Soligorsk|1420|52.79,27.54
Nghĩa Đô|34|21.05,105.80
Monkayo|165|7.82,126.05
South Gate|79|33.95,-118.21
Jounieh|1442|33.98,35.62
Caloundra|105|-26.80,153.12
Ceyhan|168|37.02,35.82
Shibata|393|37.95,139.33
Stellenbosch|61|-33.93,18.87
Bārmer|94|25.75,71.39
Maribor|1642|46.56,15.65
Portsmouth|644|36.84,-76.30
Muroran|154|42.32,140.99
Gütersloh|317|51.91,8.38
Limpio|1060|-25.17,-57.49
Saint-Denis|141|48.94,2.35
Khōst|1643|33.34,69.92
Sparks|477|39.53,-119.75
Erechim|217|-27.63,-52.28
Cáceres|1345|39.48,-6.37
Nanxi|2|28.84,104.98
General Trias|345|14.39,120.88
Pūth Kalān|18|28.71,77.08
Japekrom|1644|7.58,-2.79
Ramenskoye|1027|55.56,38.24
Ouislane|279|33.91,-5.49
Hemel Hempstead|30|51.75,-0.45
Kuniyamuttūr|64|10.96,76.95
Bang Na|58|13.67,100.64
Sardārshahr|94|28.44,74.49
Sānand|45|22.99,72.38
Sāhibganj|238|25.24,87.63
Ash-Shaykh Zāyid|71|30.02,31.00
Tema New Town|155|5.65,0.03
Lubu|4|23.17,112.28
Jastrzębie Zdrój|901|49.96,18.57
Río Gallegos|1645|-51.63,-69.25
Shimada|396|34.82,138.18
Jinsha|28|32.09,121.07
Ciudad Río Bravo|516|25.99,-98.09
Ŭnch’ŏn-ŭp|1083|38.57,125.43
Paramagudi|64|9.55,78.59
Shkodër|1646|42.07,19.51
Zerakpur|191|30.66,76.82
Las Rozas de Madrid|89|40.49,-3.87
Yuma|188|32.73,-114.62
Paranavaí|156|-23.07,-52.47
Ducheng|4|23.24,111.53
Cipolletti|1647|-38.93,-67.99
Kamisu|946|35.90,140.67
Burdur|1648|37.72,30.29
Shenjiamen|16|29.96,122.30
Ōmura|702|32.92,129.95
San Carlos de Bariloche|1647|-41.15,-71.31
Inhambane|1466|-23.86,35.38
Novopolotsk|765|55.53,28.59
Tiruchengode|64|11.38,77.89
Amozoc de Mota|180|19.05,-98.05
Brockton|466|42.08,-71.02
Owendo|373|0.29,9.50
Mons|1160|50.45,3.95
Hương Thủy|234|16.42,107.64
Yotsukaidō|327|35.65,140.17
Boli|22|45.75,130.58
Gafsa|1649|34.42,8.78
Xiaoshan|16|30.17,120.26
Saint-Michel de l'Atalaye|957|19.37,-72.33
Xingguo|72|34.86,105.67
Pagoh|367|2.15,102.77
San Fernando|444|36.48,-6.20
Dearborn|475|42.32,-83.18
Federal Way|399|47.32,-122.31
Closepet|33|12.72,77.28
Emmiganūr|177|15.77,77.48
Labuan|1650|5.28,115.25
Lindi|1651|-10.00,39.72
Lee's Summit|616|38.91,-94.38
Daanbantayan|333|11.25,124.01
Vaniyambadi|64|12.68,78.62
Delft|364|52.01,4.36
Kovilpatti|64|9.17,77.87
Asheville|347|35.60,-82.55
Ushirombo|848|-3.49,31.96
Aqaba|1652|29.53,35.01
Catumbela|541|-12.43,13.55
Frederiksberg|285|55.68,12.53
Kutloanong|539|-27.83,26.75
Biu|295|10.61,12.19
Olupona|476|7.60,4.19
Romford|30|51.58,0.19
Vostochnoe Degunino|19|55.88,37.56
Rawad|1306|36.89,10.19
Cereté|599|8.88,-75.79
Roquetas de Mar|444|36.76,-2.61
Spokane Valley|399|47.67,-117.24
Kanuma|577|36.55,139.73
As Salamīyah|631|35.01,37.05
Parli Vaijnāth|13|18.85,76.53
Bình Minh|1301|10.07,105.82
Alkmaar|418|52.63,4.75
Tiko|1072|4.08,9.36
Wuchang|22|44.93,127.16
Djougou|1653|9.71,1.67
Aracruz|574|-19.82,-40.27
Leskovac|253|43.00,21.95
Behshahr|985|36.69,53.55
Hanamaki|892|39.38,141.12
Tiflet|186|33.89,-6.31
Bibā|936|28.92,30.99
Sanjō|393|37.62,138.95
Nemby|1060|-25.39,-57.54
Livonia|475|42.37,-83.35
Al Qurayn|667|30.62,31.74
Mainpuri|102|27.23,79.03
Khāmgaon|13|20.71,76.57
Roswell|584|34.02,-84.36
Aksum|637|14.12,38.72
Makrāna|94|27.04,74.72
Yonezawa|1006|37.91,140.12
São João del Rei|110|-21.14,-44.26
Orem|1107|40.30,-111.69
Allinagaram|64|10.03,77.48
Dunhou|127|27.05,114.90
Bayan Hot|85|38.84,105.67
Ximeicun|66|24.99,118.39
Azumino|751|36.29,137.89
Daxi|35|24.88,121.29
Novyy Urengoy|1569|66.08,76.63
Boryeong|461|36.35,126.60
Lod|947|31.95,34.89
Yilan|35|24.76,121.75
Awsīm|71|30.12,31.14
Gjakovë|1654|42.38,20.43
Ruwa|1655|-17.89,31.24
Sông Cầu|663|13.46,109.22
Pendang|552|6.00,100.48
Paracatu|110|-17.22,-46.87
Fall River|466|41.70,-71.16
Cacém|579|38.77,-9.30
Gudiyatham|64|12.95,78.87
Zhongduo|1|28.85,108.76
Hayes|30|51.52,-0.42
Ashiya|209|34.73,135.30
Dhār|148|22.59,75.30
Lawrence|719|38.97,-95.24
Gambat|17|27.35,68.52
Novoural’sk|216|57.25,60.09
The Woodlands|131|30.16,-95.49
Zheleznogorsk|299|56.25,93.53
Bandar Kinrara|380|3.05,101.64
Fangcheng|44|33.26,113.00
West Albany|31|42.68,-73.78
Khương Đình|34|20.98,105.82
Norrköping|1277|58.59,16.18
Bohicon|1523|7.18,2.07
Daotian|27|36.83,118.90
Yakima|399|46.60,-120.51
Yunnanyi|48|25.42,100.69
Shuangliao|50|43.51,123.50
Mogi Mirim|14|-22.43,-46.96
Lajeado|217|-29.47,-51.96
García|288|25.80,-100.59
Quincy|466|42.25,-71.00
Aflou|1416|34.11,2.10
Yala|1656|6.54,101.28
Dipolog|320|8.57,123.33
Al-Qāsim|640|32.30,44.68
Baraut|102|29.10,77.26
Zhaoyuan|22|45.52,125.08
Michurinsk|886|52.91,40.48
Kuala Nerus|673|5.37,103.02
Kribi|1613|2.94,9.91
Guadalajara|1252|40.63,-3.16
Düren|317|50.80,6.49
České Budějovice|1657|48.97,14.47
Fuwwah|1181|31.20,30.55
Yashio|243|35.82,139.84
Lysychansk|716|48.91,38.42
Monastir|1658|35.78,10.83
Harlow|30|51.78,0.11
Dalai|50|45.50,124.30
Hesperia|79|34.43,-117.30
Lere|164|10.39,8.57
La Spezia|519|44.10,9.82
Carson|79|33.83,-118.28
Barletta|854|41.31,16.28
Modi‘in Makkabbim Re‘ut|947|31.89,35.02
Polatlı|84|39.58,32.14
Tangwu|27|36.45,118.86
Boca Raton|322|26.36,-80.08
Jiayue|27|36.02,119.18
Santa Monica|79|34.02,-118.49
Kalibo|620|11.71,122.36
Rubio|894|7.70,-72.36
Praga Północ|178|52.25,21.03
Kalyani|65|22.98,88.43
Changping|3|40.22,116.23
Inagi|23|35.63,139.50
Râmnicu Vâlcea|1659|45.10,24.37
Ōbu|129|35.02,136.95
Galle|1660|6.05,80.21
Stilfontein|746|-26.84,26.77
Doddaballapura|33|13.29,77.54
Heerlen|1492|50.88,5.98
Ozamiz City|419|8.15,123.84
Lorca|621|37.67,-1.70
Itajubá|110|-22.43,-45.45
Qonce|305|-32.88,27.39
Jinja|1563|0.44,33.20
Nouméa|1661|-22.27,166.45
Kitakami|892|39.28,141.12
Heho|1200|20.72,96.82
Kalaw|1200|20.63,96.56
Wonosobo|179|-7.36,109.90
La Marsa|439|36.88,10.32
Kineshma|704|57.44,42.13
Negage|834|-7.76,15.27
Bafra|723|41.57,35.90
Chīrāla|177|15.82,80.35
Wukari|1525|7.87,9.78
Krasnogorsk|1027|55.82,37.33
San Marcos|79|33.14,-117.17
Pushkin|55|59.71,30.40
Hastings|30|50.86,0.58
Moa|838|20.66,-74.95
Lianzhou|4|24.78,112.37
Sunyani|1644|7.34,-2.33
Malacatán|1662|14.91,-92.06
Avaré|14|-23.10,-48.93
Magadan|1663|59.56,150.80
Beni Mered|818|36.52,2.86
Igbo-Ora|83|7.43,3.29
Cajamar|14|-23.36,-46.88
High Peak|30|53.37,-1.85
Akot|13|21.10,77.06
Kaizuka|107|34.45,135.35
Palimanan|114|-6.71,108.43
Fatehpur|94|27.99,74.96
Patos|383|-7.02,-37.28
Yingqiu|27|36.53,118.99
Plantation|322|26.13,-80.23
Grudziądz|821|53.48,18.75
Gharroli|18|28.62,77.33
Njombe|1535|-9.35,34.77
Semenyih|380|2.95,101.84
Maizuru|222|35.45,135.33
Selong|654|-8.65,116.53
Concepción|174|10.41,-71.69
Lynn|466|42.47,-70.95
Villa María|143|-32.41,-63.24
Ratchaburi|1509|13.54,99.82
Pamekasan|95|-7.16,113.47
Gravatá|187|-8.20,-35.56
Sendai|511|31.82,130.30
Esslingen|497|48.74,9.30
Darlington|30|54.52,-1.55
Muğla|1664|37.22,28.37
Bang Phlat|58|13.79,100.50
Tübingen|497|48.52,9.05
Pandeglang|159|-6.31,106.11
Miami Beach|322|25.79,-80.13
Rajpura|191|30.48,76.59
Lucas do Rio Verde|495|-13.07,-55.91
Sibolga|119|1.74,98.78
Serra Talhada|187|-7.99,-38.30
Sakai|970|36.15,136.19
Arden-Arcade|79|38.60,-121.38
Pariaman|338|-0.62,100.12
Kudus|179|-6.80,110.84
Rohri|17|27.69,68.90
Westminster|79|33.76,-118.01
Alessandria|372|44.91,8.61
Longonjo|509|-12.91,15.25
Longmont|425|40.17,-105.10
Hohoe|1434|7.15,0.47
Delmas|747|-26.15,28.68
Nasinu|1665|-18.07,178.51
Duitama|1255|5.82,-73.03
Muan|928|34.99,126.48
Danjiangkou|10|32.54,111.51
Kot Kapūra|191|30.58,74.83
Tepatitlán de Morelos|219|20.82,-102.76
Bai’anba|1|30.76,108.44
Kabirwala|11|30.40,71.86
Erciş|567|39.03,43.36
Bugulma|261|54.54,52.80
El Shorouk|24|30.14,31.62
Sassari|1352|40.73,8.56
Kilosa|623|-6.83,36.98
Manhuaçu|110|-20.26,-42.03
Caringin|114|-6.71,106.82
Bhandāra|13|21.17,79.65
Santa Barbara|79|34.42,-119.70
Ubatuba|14|-23.43,-45.07
Iserlohn|317|51.38,7.70
Witten|317|51.44,7.35
Nisshin|129|35.14,137.05
Higashi-Matsuyama|243|36.03,139.42
Cuamba|916|-14.80,36.54
Stevenage|30|51.90,-0.20
São João da Boa Vista|14|-21.97,-46.80
Pickering|103|43.90,-79.13
Cidade Ocidental|208|-16.11,-47.93
Zhongshu|48|24.52,103.77
Türkmenbaşy|1666|40.02,52.96
Southport|30|53.65,-3.01
Huazhou|4|21.63,110.58
Phú Thọ|695|21.40,105.22
Ratingen|317|51.30,6.85
Porto Amboim|1134|-10.73,13.77
Soran|193|36.66,44.54
Redding|79|40.59,-122.39
Xingren|67|25.43,105.23
Cárdenas|775|18.00,-93.38
Grahamstown|305|-33.30,26.53
Banga|291|6.42,124.78
Longquan|48|24.67,102.16
Kalamariá|850|40.58,22.95
Yatou|27|37.16,122.44
Tanfang|27|36.70,118.67
Patrocínio|110|-18.94,-46.99
Surallah|291|6.38,124.75
Lodja|1667|-3.52,23.60
Tartu|1668|58.38,26.73
Sablayan|1082|12.83,120.77
Molārband|18|28.50,77.31
Pergamino|514|-33.89,-60.57
Marl|317|51.66,7.09
Macon|584|32.84,-83.63
Bạch Mai|34|20.98,105.83
Jirapa|1669|10.54,-2.70
Rayachoti|177|14.06,78.75
Arujá|14|-23.40,-46.32
Al Minshāh|956|26.48,31.80
Daisen|863|39.44,140.49
Nakonde|1670|-9.34,32.74
Bethlehem|539|-28.23,28.31
Niğde|1671|37.97,34.68
Newmarket|103|44.05,-79.47
Lünen|317|51.62,7.53
Meshgīn Shahr|699|38.40,47.68
Launceston|990|-41.44,147.13
Ga-Rankuwa|746|-25.62,27.99
Gaoyou|28|32.79,119.44
Kunjah|11|32.53,73.97
Lüleburgaz|1672|41.40,27.36
Myitkyina|1673|25.38,97.40
Lqoliaa|436|30.30,-9.47
Yulinshi|12|38.29,109.74
Chauk|1465|20.90,94.82
Al Badrashayn|71|29.85,31.27
Thakhèk|1674|17.41,104.83
Chinhoyi|1529|-17.37,30.20
Namyangju|265|37.64,127.21
‘Amrān|1675|15.66,43.94
Imizu|693|36.77,137.13
Meridian|1039|43.61,-116.39
San Leandro|79|37.72,-122.16
Kishorganj|20|24.44,90.78
Caratinga|110|-19.79,-42.14
Mtwapa|1508|-3.94,39.75
Emure-Ekiti|661|7.44,5.46
Hanting|27|36.77,119.21
Kattaqo’rg’on Shahri|510|39.91,66.27
Greenville|347|35.61,-77.37
Hradec Králové|1676|50.21,15.83
Tongren|67|27.72,109.19
Saquarema|43|-22.90,-42.47
Körfez|915|40.77,29.78
Mihara|274|34.40,133.08
Çankırı|1677|40.60,33.62
Eslāmābād-e Gharb|493|34.11,46.53
Chester|30|53.19,-2.89
Moḩammadīyeh|812|36.22,50.18
Retalhuleu|1678|14.54,-91.68
Araripina|187|-7.58,-40.50
Nanaimo|459|49.17,-123.94
Ziway|638|7.93,38.72
Palmerston North|1679|-40.36,175.61
Kuznetsk|568|53.12,46.60
Tual|791|-5.63,132.75
Montelíbano|599|7.98,-75.42
Xihe|10|31.69,113.47
Guliston|1680|40.50,68.78
San Juan Bautista|1104|11.01,-63.94
Ústí nad Labem|1681|50.66,14.03
Cubal|541|-13.04,14.25
Kadayanallur|64|9.07,77.34
Phra Khanong|58|13.70,100.60
Valparai|64|10.33,76.95
Masvingo|1682|-20.06,30.83
Abū Qurqāş|911|27.93,30.84
Duobao|10|30.67,112.69
Kirovo-Chepetsk|588|58.55,50.03
Berdsk|192|54.75,83.10
Bougouni|783|11.42,-7.48
Bela Bela|940|-24.88,28.28
Pleven|1683|43.42,24.62
Reconquista|337|-29.15,-59.65
Huddinge|210|59.24,17.98
Pollachi|64|10.66,77.01
Daharki|17|28.05,69.70
Prosperidad|860|8.58,125.90
El Khroub|652|36.26,6.69
Alabel|291|6.10,125.29
Wajir|1684|1.75,40.06
Marudi|707|4.18,114.32
New Plymouth|1685|-39.07,174.08
Kāvali|177|14.92,79.99
Edmond|446|35.65,-97.48
Wembley|30|51.55,-0.30
Airdrie|245|51.30,-114.04
San Vicente|514|-35.02,-58.42
Botoşani|1686|47.75,26.67
Cela|1134|-11.42,15.12
Cafunfo|1009|-8.77,18.00
Quissecula|1134|-11.39,15.09
Kanata|103|45.30,-75.92
Roha|13|18.44,73.12
Alvand|812|36.19,50.06
Luomen|72|34.75,105.02
Fort-de-France|1687|14.60,-61.07
Ancona|1688|43.61,13.51
Isieke|1418|6.38,8.04
Huaidian|44|33.43,115.03
Mancherial|42|18.87,79.43
Dinga|11|32.64,73.72
Kwail-ŭp|1083|38.45,125.02
Mogok|270|22.92,96.51
Nampa|1039|43.54,-116.56
Saphan Sung|58|13.77,100.68
Point Pedro|1268|9.82,80.23
Butajīra|1199|8.12,38.37
Avignon|362|43.95,4.81
Gatchina|1689|59.58,30.13
Baisha|47|21.72,109.68
Grays|30|51.48,0.33
Msaken|1087|35.73,10.58
Itapeva|14|-23.98,-48.88
Olavarría|514|-36.89,-60.32
Masasi|1392|-10.72,38.80
Lillestrøm|1690|59.96,11.05
Cáceres|495|-16.07,-57.68
Calauan|345|14.15,121.32
Avaniyāpuram|64|9.88,78.11
Modiin Ilit|331|31.93,35.04
Nyaunglebin|1020|17.95,96.72
Trenton|914|40.22,-74.74
Kōka|796|34.98,136.16
Sangyoung|68|16.81,96.13
Miaohang|0|31.32,121.44
Maitland|51|-32.73,151.56
Murādnagar|102|28.78,77.50
Tuggeranong|754|-35.42,149.07
Ankleshwar|45|21.63,72.99
Fujin|22|47.25,132.03
Yoff|115|14.75,-17.49
Kadiri|177|14.11,78.16
Granada|1691|11.93,-85.95
Níkaia|457|37.97,23.65
Katwa|905|0.09,29.31
Mulongo|1159|-7.83,27.00
Marseille 13|362|43.32,5.41
Lankaran|1692|38.75,48.85
Huaicheng|4|23.92,112.18
Shahdol|148|23.29,81.36
Shrirampur|13|19.62,74.66
Kwangyang|928|34.98,127.59
Alīgūdarz|824|33.40,49.69
Ŭndŏk|830|42.52,130.33
Houmt Souk|1693|33.88,10.86
Miragoâne|1694|18.45,-73.09
Gießen|469|50.59,8.68
Polangui|1203|13.29,123.49
Hongseong|461|36.60,126.66
Mahobā|102|25.29,79.88
Guidonia Montecelio|130|41.99,12.72
Micheng|48|25.34,100.49
Lorena|14|-22.73,-45.12
Mudon|657|16.26,97.72
Lucheng|25|31.23,117.28
Hede|28|33.77,120.26
Kūhdasht|824|33.53,47.61
Chengxiang|1|31.40,109.57
Cruzeiro do Sul|687|-7.63,-72.68
Biyalā|1181|31.17,31.22
Harrogate|30|53.99,-1.54
Banjar|450|-8.19,114.97
Bibir Hat|77|22.68,91.79
Sambava|1695|-14.27,50.17
Gantang|92|27.44,111.97
Nusaybin|1347|37.07,41.21
Cicurug|114|-6.78,106.78
Nandajie|1|29.34,105.89
Lengshuitan|92|26.41,111.60
Kartasura|179|-7.55,110.74
Calabanga|1203|13.71,123.21
Shwebo|787|22.57,95.70
Iga|869|34.76,136.13
Talavera de la Reina|1252|39.96,-4.83
Hartlepool|30|54.69,-1.21
Ereğli|1610|41.28,31.42
Fusagasugá|465|4.34,-74.36
Mangaldan|1261|16.07,120.40
Newton|466|42.34,-71.21
Nuneaton|30|52.52,-1.47
Toms River|914|39.95,-74.20
Rāmgarh|238|23.63,85.52
Habiganj|1036|24.38,91.41
Wangqing|50|43.31,129.76
Rafaela|337|-31.25,-61.49
Carmel|360|39.98,-86.12
Xiazhuang|27|36.45,119.84
Contai|65|21.78,87.75
Khan Na Yao|58|13.83,100.68
Hanau am Main|469|50.13,8.91
Montero|167|-17.34,-63.25
Sangrūr|191|30.25,75.84
Chosica|1214|-11.94,-76.71
Val Dor|1065|5.25,100.49
Alaghsas|1350|17.02,8.02
Thul|17|28.24,68.78
Gengqing|2|31.82,98.58
Pardubice|1696|50.04,15.78
Linjiacun|27|35.99,119.65
Zhoujiaba|1|30.84,108.37
Barra do Corda|343|-5.51,-45.24
Norwalk|1357|41.12,-73.41
Waukegan|113|42.36,-87.84
Deltona|322|28.90,-81.26
Takayama|708|36.13,137.25
Berisso|514|-34.87,-57.88
Honghe|27|36.40,118.92
Hawthorne|79|33.92,-118.35
Montepuez|1049|-13.13,39.00
Nirmal|42|19.10,78.34
Fūlād Shahr|204|32.49,51.40
Al Bahah|1697|20.01,41.47
Fukuroi|396|34.75,137.92
Bhimdatta|1138|28.96,80.18
Klangenan|114|-6.71,108.44
El Puerto de Santa María|444|36.59,-6.23
Mobara|327|35.43,140.30
Ben Arous|1500|36.75,10.22
Quixadá|122|-4.97,-39.02
Ciénaga|594|11.01,-74.25
Le Kram|439|36.84,10.32
Hastings|1698|-39.64,176.85
Heroica Ciudad de Juchitán de Zaragoza|988|16.43,-95.02
Ifo|422|6.81,3.20
Laem Chabang|1098|13.09,100.88
Baixi|2|28.70,104.55
Fort Smith|1148|35.39,-94.40
Deoband|102|29.70,77.68
North Vancouver|459|49.32,-123.07
Suffolk|644|36.73,-76.58
Sugar Land|131|29.62,-95.63
Livermore|79|37.68,-121.77
Lidu|1|29.74,107.29
Kozan|168|37.46,35.82
Neyyāttinkara|369|8.40,77.09
Tāndā|102|26.55,82.66
Bais|333|9.59,123.12
Mogoditshane|1699|-24.63,25.87
Nowshera Kalan|62|34.02,71.97
Taikkyi|68|17.31,95.96
Sarov|257|54.95,43.32
Arayat|607|15.15,120.77
Nashua|1566|42.77,-71.47
Yuzhou|44|34.15,113.47
Qorveh|784|35.17,47.81
Samannūd|515|30.96,31.24
Yingge|76|24.96,121.35
Wakiso|185|0.40,32.46
Idiofa|586|-4.97,19.59
Gusong|2|28.31,105.24
Kolar|148|23.16,77.42
Yozgat|1700|39.82,34.80
Al-Tabqa|561|35.84,38.55
Reading|198|40.34,-75.93
Jhumri Telaiya|238|24.43,85.53
Redditch|30|52.31,-1.95
Surigao|860|9.79,125.50
Balkanabat|1666|39.51,54.37
Yeysk|357|46.69,38.28
Tagaytay|345|14.10,120.93
Ŏrang|830|41.45,129.66
Arecibo|1701|18.47,-66.72
Hanchuan|10|30.65,113.77
Aruppukkottai|64|9.51,78.10
Takasago|209|34.76,134.79
Maumere|619|-8.62,122.21
Buzuluk|531|52.78,52.26
Dapitan|320|8.66,123.42
Concord|347|35.41,-80.58
Farīdkot|191|30.67,74.76
Tiefu|28|34.53,118.03
Maco|165|7.36,125.86
San Antonio|811|-33.59,-71.61
Velbert|317|51.34,7.04
Kadugli|1702|11.01,29.72
Qiongshan|97|20.01,110.35
Madgaon|1607|15.28,73.96
Gitarama|1703|-2.07,29.76
Ludwigsburg|497|48.90,9.19
Deqing|16|30.54,119.96
Gurupi|864|-11.73,-49.07
Indio|79|33.72,-116.22
Rio Rancho|532|35.23,-106.66
Enchanted Hills|532|35.34,-106.59
Taroudant|436|30.47,-8.88
Junín|514|-34.59,-60.95
Santa Fe|532|35.69,-105.94
Sandy|1107|40.59,-111.88
Xujiang|127|26.84,116.32
Settsu|107|34.78,135.60
Wonosari|744|-7.97,110.60
Whittier|79|33.98,-118.03
Velampālaiyam|64|11.14,77.31
Thượng Cát|34|21.09,105.73
Ben Gardane|1693|33.14,11.22
Bantayan|333|11.17,123.72
Midrand|26|-25.98,28.12
Maghnia|1249|34.85,-1.73
Jamūī|183|24.93,86.23
Qaraçuxur|128|40.40,49.97
Maladziečna|1420|54.32,26.85
Glyfáda|457|37.86,23.76
Igede-Ekiti|661|7.67,5.13
Kirkland|399|47.68,-122.21
Ende|619|-8.84,121.66
Mishan|22|45.55,131.88
Lund|761|55.71,13.19
Nenjiang|22|49.17,125.22
Sefrou|279|33.83,-4.83
Anjār|45|23.11,70.03
Menifee|79|33.73,-117.15
Cornellà de Llobregat|182|41.35,2.08
Fulham|30|51.48,-0.20
Paralakhemundi|267|18.78,84.10
Houndé|352|11.50,-3.52
Brindisi|854|40.63,17.94
Newport Beach|79|33.62,-117.93
Tracy|79|37.74,-121.43
Ad Douiem|797|14.00,32.31
Citrus Heights|79|38.71,-121.28
Norton|1529|-17.88,30.70
Bend|467|44.06,-121.32
Lerik|1704|38.77,48.41
Gubkin|794|51.28,37.54
Vavoua|682|7.38,-6.48
Effium|1418|6.63,8.06
Jharia|238|23.74,86.41
Hacienda Santa Fe|219|20.52,-103.38
Kongolo|1297|-5.39,27.00
Ban Mai|1193|7.20,100.55
Sơn Trà|250|16.06,108.23
Menglang|48|22.56,99.91
San Ramón de la Nueva Orán|573|-23.14,-64.32
Ad Dawādimī|74|24.51,44.39
Campana|514|-34.16,-58.96
Montréal-Nord|173|45.60,-73.63
Louis Trichardt|940|-23.04,29.90
Kāraikāl|464|10.92,79.83
Canton|475|42.31,-83.48
Caguas|1705|18.23,-66.05
Kāmthi|13|21.22,79.20
Lehigh Acres|322|26.63,-81.62
Hānsi|232|29.10,75.96
Greenburgh|31|41.03,-73.84
Kasoa|1119|5.53,-0.42
Shizilu|27|35.17,118.83
Asnières-sur-Seine|141|48.92,2.28
Batticaloa|1575|7.71,81.69
Nanterre|141|48.89,2.21
Gbawe|155|5.58,-0.31
Tumaco|728|1.79,-78.79
Chaykovskiy|326|56.76,54.11
Rat Burana|58|13.68,100.51
Atlixco|180|18.91,-98.44
Brno střed|706|49.19,16.61
Ixelles|319|50.83,4.37
Mayiladuthurai|64|11.10,79.66
Jiangshan|27|36.68,120.53
Hualpén|1078|-36.79,-73.10
Paraiso|775|18.40,-93.21
Vĩnh Tuy|34|21.00,105.88
Gotemba|396|35.32,138.94
Abū an Numrus|71|29.95,31.20
Bojonegoro|95|-7.15,111.88
Zhaogezhuang|49|39.77,118.41
Toledo|1252|39.86,-4.02
Al Farwānīyah|1706|29.28,47.96
Anakapalle|177|17.69,83.00
Victorias|620|10.90,123.07
Hamakita|396|34.80,137.78
Tulcán|1707|0.81,-77.72
Idanre|424|7.11,5.12
Apartadó|147|7.88,-76.63
Bloomington|697|44.84,-93.30
Anlong|67|25.10,105.52
Tagbilaran City|333|9.66,123.85
Puli|35|23.97,120.97
Navegantes|456|-26.90,-48.65
Germantown|517|39.17,-77.27
Kitanagoya|129|35.25,136.88
Le Sud-Ouest|173|45.47,-73.59
Gyōda|243|36.14,139.46
Clifton|914|40.86,-74.16
Nitra|1708|48.31,18.08
Miaoli|35|24.56,120.82
Qamdo|365|31.13,97.18
Cái Răng|212|10.00,105.75
Kampung Manjoi|410|4.62,101.07
Dunkirk|1029|51.03,2.38
Bangkalan|95|-7.05,112.74
Chigorodó|147|7.67,-76.68
Kasihan|744|-7.83,110.33
Viacha|146|-16.65,-68.30
Maduravoyal|64|13.07,80.16
Ibshawāy|576|29.36,30.68
Kashiwazaki|393|37.37,138.55
Sārni|148|22.10,78.17
Grimsby|30|53.57,-0.08
Nanfeng|4|23.73,111.80
Ama|129|35.18,136.80
Cannock|30|52.69,-2.03
Duluth|697|46.78,-92.11
Moncton|1709|46.09,-64.80
Rutoma|1090|-0.57,30.38
Champaign|113|40.12,-88.24
Volos|1360|39.37,22.95
Samch’ŏn|1083|38.36,125.33
Gbarnga|1710|7.00,-9.47
Potiskum|1471|11.71,11.08
Tajrīsh|41|35.80,51.43
Novi Pazar|253|43.14,20.51
Melilla|1711|35.29,-2.94
Poitiers|963|46.58,0.34
Dausa|94|26.89,76.34
Kepong|223|3.21,101.64
Keffi|1463|8.85,7.87
Coari|135|-4.08,-63.14
Galway|1712|53.27,-9.05
Usol’ye-Sibirskoye|491|52.75,103.65
Bukit Timah|52|1.33,103.79
Cacoal|546|-11.44,-61.45
Panevėžys|1713|55.73,24.36
Zhonggulou|1|30.82,108.38
Parādīp Garh|267|20.32,86.61
Heidelberg|26|-26.50,28.36
Flensburg|995|54.79,9.44
Longnan|72|33.40,104.92
Peterborough|103|44.30,-78.32
Ryūgasaki|946|35.90,140.18
Treviso|978|45.67,12.24
Helong|50|42.54,129.00
Tecomán|1307|18.92,-103.88
Peñaflor|60|-33.61,-70.88
Obruchevo|19|55.66,37.52
Adwa|637|14.16,38.90
Esmeraldas|110|-19.76,-44.31
Chino|79|34.01,-117.69
Arauca|1714|7.08,-70.76
El Bayadh|1715|33.68,1.02
Mukachevo|1304|48.44,22.72
Krasnaya Glinka|531|53.74,52.94
Redenção|215|-8.03,-50.03
Yokote|863|39.32,140.55
Alhambra|79|34.10,-118.13
Bangil|95|-7.60,112.82
Định Công|34|20.98,105.83
Nanding|27|36.75,118.06
Birni N Konni|1309|13.80,5.25
Moriyama|796|35.07,135.98
Ogden|1107|41.22,-111.97
Sóc Sơn|34|21.26,105.85
Lakang|1673|24.66,97.19
Versailles|141|48.80,2.13
Guozhen|12|34.37,107.36
Sandnes|1338|58.85,5.74
Khalifah A City|169|24.43,54.60
Tārūt|259|26.57,50.04
Los Reyes Acaquilpan|189|19.36,-98.98
Maun|1716|-19.98,23.42
Torre del Greco|349|40.79,14.37
Al Marj|1717|32.49,20.83
Lido di Ostia|130|41.73,12.28
Redwood City|79|37.49,-122.24
Sekimachi|708|35.48,136.92
Dengzhou|27|37.81,120.76
Bonāb|230|37.34,46.06
Mehestan|225|35.99,50.75
Yegor’yevsk|1027|55.38,39.04
Goiana|187|-7.56,-35.00
Courbevoie|141|48.90,2.26
Bellingham|399|48.76,-122.49
Qufu|27|35.60,116.99
Essaouira|323|31.51,-9.77
Makeni|1718|8.89,-12.04
Iwamizawa|154|43.20,141.76
Hingoli|13|19.71,77.14
Gia Nghĩa|979|12.00,107.69
Muñoz|607|15.72,120.90
Monte Chingolo|514|-34.73,-58.35
O'Fallon|616|38.81,-90.70
Puerto Maldonado|1719|-12.59,-69.20
Santa Inês|343|-3.67,-45.38
Mohammed Bin Zayed City|169|24.35,54.55
Sintang|445|0.07,111.50
Rukban|1720|33.31,38.70
Damansara Damai|380|3.20,101.59
Vwawa|1097|-9.11,32.93
Repentigny|173|45.74,-73.45
Gonaïves|957|19.45,-72.69
Unaí|110|-16.36,-46.91
Guanambi|111|-14.22,-42.78
Sathon|58|13.71,100.53
Bāruni|183|25.48,85.97
Hoover|1110|33.41,-86.81
Créteil|141|48.79,2.47
Jeypore|267|18.86,82.57
Como|235|45.81,9.08
Ílion|457|38.03,23.70
Madaripur|20|23.17,90.21
Ciudad Mante|516|22.74,-98.97
Konotop|982|51.23,33.20
Ijuí|217|-28.39,-53.91
Pato Branco|156|-26.23,-52.67
Rivera|1721|-30.91,-55.55
Komae|23|35.63,139.58
Laojunmiao|72|39.83,97.73
Cottbus|1212|51.76,14.33
Túxpam de Rodríguez Cano|670|20.96,-97.41
Seropédica|43|-22.74,-43.71
Chiguayante|1078|-36.93,-73.03
Epe|7|6.58,3.98
El Ejido|444|36.78,-2.81
Nakatsu|614|33.60,131.19
Melbourne|322|28.08,-80.61
Gamboru|295|12.37,14.21
Dien Bien Phu|1722|21.39,103.02
Tlaxcala|1723|19.32,-98.24
Akhisar|1023|38.92,27.84
Danbury|1357|41.39,-73.45
Sumenep|95|-7.01,113.86
Ushiku|946|35.97,140.13
Katunayaka|473|7.17,79.89
Yeongju|598|36.82,128.63
Dacheng|97|19.51,109.39
Mianyang|12|33.16,106.69
Bijnor|102|29.37,78.14
Tanjay|333|9.52,123.16
St Albans|30|51.75,-0.33
Fnidek|309|35.85,-5.36
Dhoraji|45|21.73,70.45
East Norwalk|1357|41.11,-73.40
Gununo|1142|6.92,37.65
Āreka|1142|7.07,37.70
Edinburg|131|26.30,-98.16
Vīrappanchathiram|64|11.35,77.71
Sunrise|322|26.13,-80.11
Salina Cruz|988|16.18,-95.19
Dundee|87|-28.17,30.23
Wilhelmshaven|580|53.55,8.10
Qūş|630|25.92,32.76
Nowy Sącz|385|49.62,20.70
Ogaminana|611|7.59,6.22
Akçapınar|1724|38.95,38.94
Kasserine|1725|35.17,8.84
Chita|129|35.00,136.86
Karakol|1726|42.49,78.39
Piet Retief|747|-27.01,30.81
Mackay|105|-21.15,149.17
Dazhong|28|33.20,120.46
Ettadhamen|1306|36.83,10.11
Suceava|1727|47.63,26.25
Heróica Zitácuaro|416|19.44,-100.36
Liaolan|27|36.67,119.88
Bālāghāt|148|21.82,80.19
Trinidad|1625|-14.83,-64.90
Phuthaditjhaba|539|-28.52,28.82
Çerkezköy|1149|41.29,28.00
Jinxiang|16|27.43,120.61
Timbuktu|1728|16.77,-3.01
Dongxia|27|36.75,118.58
Saint-Pierre|1324|-21.34,55.48
Techiman|1729|7.59,-1.94
Bloomington|360|39.17,-86.53
Belo Jardim|187|-8.34,-36.42
Kampung Sungai Kajang|380|3.42,101.17
Feni|77|23.01,91.40
Udhampur|229|32.92,75.14
Wanju|479|35.85,127.15
Najībābād|102|29.61,78.34
Wako|243|35.79,139.62
Binonga|620|10.77,122.98
Degan|1|29.28,106.23
Xiannü|28|32.43,119.56
Bāghestān|41|35.65,51.13
Ayase|81|35.44,139.43
Idaiyarpālaiyam|64|11.04,76.92
Higashiyamato|23|35.76,139.45
Cicero|113|41.85,-87.75
Darhan|1730|49.49,105.92
Paris 10 Entrepôt|141|48.87,2.36
Yinma|27|36.66,119.46
Hemet|79|33.75,-116.97
Chiclana de la Frontera|444|36.42,-6.14
Cianorte|156|-23.66,-52.60
Pinheiro|343|-2.52,-45.08
Ocotlán|219|20.35,-102.77
Fredrikstad|1731|59.22,10.93
Sliven|1732|42.69,26.33
South Shields|30|55.00,-1.43
Derry|788|55.00,-7.31
Hilversum|418|52.22,5.18
Lingdong|22|46.55,131.14
Nanzhang Chengguanzhen|10|31.78,111.83
Hamma Bouziane|652|36.41,6.60
Al Qanāţir al Khayrīyah|263|30.19,31.14
Đông Ngạc|34|21.08,105.77
Kisilevsk|537|54.00,86.65
Şabrātah|1162|32.79,12.49
Yangp'yŏng|265|37.49,127.49
João Monlevade|110|-19.81,-43.17
Ungsang|316|35.41,129.17
Kafr az Zayyāt|515|30.82,30.82
Johns Creek|584|34.03,-84.20
La Piedad de Cabadas|416|20.34,-102.02
Mission|131|26.22,-98.33
Yamatokōriyama|755|34.61,135.77
Troy|475|42.61,-83.15
São Bento do Sul|456|-26.25,-49.38
Marilao|607|14.76,120.95
Buena Park|79|33.87,-118.00
Xucheng|4|20.33,110.17
Ihiala|202|5.85,6.86
Harihar|33|14.51,75.81
Chilla Soroda Bāngar|18|28.60,77.30
Kapiri Mposhi|899|-13.97,28.67
Carpina|187|-7.85,-35.25
Fort Abbas|11|29.19,72.86
Sirsilla|42|18.39,78.81
Moju|215|-1.88,-48.77
Ceuta|1733|35.89,-5.32
Sinwŏn-ŭp|1083|38.24,125.76
Pori|1734|61.48,21.79
Owariasahi|129|35.21,137.03
Margahayukencana|114|-6.97,107.57
Wensu|75|41.28,80.24
Al Khārjah|1735|25.45,30.55
Al-Khārijah|1735|25.25,30.55
Bulacan|607|14.79,120.88
San José de Guanipa|386|8.89,-64.17
Picos|363|-7.08,-41.47
Amakusa|420|32.46,130.19
Echizen|970|35.89,136.17
Kimitsu|327|35.35,139.87
Galesong|220|-5.32,119.37
Bambari|1736|5.77,20.68
Mar del Tuyú|514|-36.57,-56.69
San Fernando|1261|16.62,120.32
Kamigyō-ku|222|35.03,135.76
Ḩawsh ‘Īsá|846|30.91,30.29
Ningyang|27|35.76,116.79
Bingerville|46|5.36,-3.89
Lodwar|1737|3.12,35.60
Ra'anana|947|32.18,34.87
Karauli|94|26.50,77.03
Mānsa|191|29.99,75.40
Uccle|319|50.80,4.34
Prešov|1738|49.00,21.24
David|1739|8.43,-82.43
Jinshi|92|29.60,111.87
Weston-super-Mare|30|51.35,-2.98
Palm Coast|322|29.58,-81.21
Botafogo|43|-22.95,-43.18
Minden|317|52.29,8.91
Montego Bay|1740|18.47,-77.92
Kraljevo|253|43.73,20.69
Norderstedt|995|53.70,9.99
Fayetteville|1148|36.06,-94.16
Sioux City|1115|42.50,-96.40
Yacuiba|1310|-22.02,-63.68
Pontevedra|887|42.43,-8.64
Muhanga|1703|-2.02,29.71
Shīrvān|1192|37.40,57.93
Marj Al Hamam|251|31.90,35.85
Sobradinho II|137|-15.63,-47.83
Ochota|178|52.22,20.99
Havířov|917|49.78,18.44
La Villa del Rosario|174|10.33,-72.31
Shikokuchūō|583|33.98,133.55
Atlantis|61|-33.57,18.48
Aoxi|127|27.43,115.84
Liping|67|26.23,109.13
Pau|963|43.31,-0.36
Rutshuru|905|-1.19,29.45
Kelo|1741|9.31,15.81
An Hải|250|16.07,108.23
Sidi Kacem|186|34.22,-5.71
Halifax|30|53.72,-1.85
Torrevieja|382|37.98,-0.68
Changqing|27|36.56,116.73
Jacobina|111|-11.18,-40.51
Malapatan|291|5.97,125.29
Cruzeiro|14|-22.57,-44.97
Dali Old Town|48|25.69,100.16
Sinhyeon|316|34.88,128.63
Xindian|27|36.80,118.29
San Martín|1521|-33.08,-68.47
Jangipur|65|24.47,88.08
Ecunna|509|-12.68,15.51
Busto Arsizio|235|45.61,8.85
Muş|1742|38.73,41.48
Douar Hicher|1743|36.83,10.09
Anzhero-Sudzhensk|537|56.08,86.02
Sahand|230|37.95,46.11
Lake Forest|79|33.65,-117.69
Arcoverde|187|-8.42,-37.05
Pernik|1744|42.60,23.03
Qiaoguan|27|36.56,118.88
Manono|1297|-7.30,27.40
Merced|79|37.30,-120.48
Minyat an Naşr|492|31.13,31.64
Sant Boi de Llobregat|182|41.34,2.04
Pozuelo de Alarcón|89|40.43,-3.81
Bagamoyo|962|-6.44,38.90
Cukai|673|4.25,103.42
Parit Sulung|367|1.98,102.88
Nangong|49|37.35,115.39
Mbalmayo|248|3.52,11.50
Lüshun|29|38.80,121.27
Troitsk|272|54.09,61.57
Mādabā|1745|31.72,35.79
Maţāy|911|28.42,30.78
Hengelo|1333|52.27,6.79
Reef Al Fujairah City|1513|25.14,56.25
Nizip|133|37.01,37.79
Nakhon Sawan|1746|15.70,100.14
Colombes|141|48.92,2.25
Lākshām|77|23.24,91.12
Longview|131|32.50,-94.74
Gobindgarh|191|30.67,76.30
Dondo|442|-19.61,34.74
Maple Ridge|459|49.22,-122.60
Caldas|147|6.09,-75.64
Ōmihachiman|796|35.13,136.10
Atambua|619|-9.11,124.89
Anguo|28|34.83,116.82
Quixeramobim|122|-5.20,-39.29
Fatsa|1055|41.03,37.50
Três Rios|43|-22.12,-43.21
Azov|290|47.11,39.41
Pagbilao|345|13.97,121.70
Bryan|131|30.67,-96.37
Ipoti|661|7.87,5.08
Shiwan|4|23.00,113.08
Edmonton|30|51.63,-0.06
Westland|475|42.32,-83.40
Ishwardi|409|24.13,89.07
Tamworth|30|52.63,-1.70
Limay|607|14.56,120.60
Bolgatanga|1747|10.79,-0.85
Donghe|2|32.23,106.30
Gosport|30|50.80,-1.13
La Dorada|662|5.45,-74.66
Le Tampon|1324|-21.28,55.52
Ratodero|17|27.80,68.29
Saunda|238|23.66,85.33
Akiruno|23|35.73,139.23
Breña|1214|-12.06,-77.05
Presidencia Roque Sáenz Peña|891|-26.79,-60.44
Maraimalainagar|64|12.80,80.03
Huaiyang|49|37.76,114.52
Coslada|89|40.42,-3.56
Ashoknagar|148|24.58,77.73
Sesto San Giovanni|235|45.53,9.23
Macaíba|358|-5.86,-35.35
Gwangju|265|37.41,127.26
Agboville|1405|5.93,-4.21
Villingen-Schwenningen|497|48.06,8.49
Tamanghasset|1748|22.79,5.52
Kaspiysk|508|42.88,47.64
Lucca|756|43.84,10.50
Babamba|195|0.18,27.48
Phulwari Sharif|183|25.58,85.07
Tangping|4|22.03,111.94
Ar Rass|415|25.87,43.50
Mhow|148|22.56,75.77
Warwick|1195|41.70,-71.42
Bartın|1749|41.64,32.34
Luzern|1750|47.05,8.31
Al Khānkah|263|30.21,31.37
Kasongo|1044|-4.43,26.67
Lakewood|79|33.85,-118.13
Guider|1751|9.93,13.95
Salmās|523|38.20,44.77
Yirga ‘Alem|680|6.75,38.42
An Khê|575|13.95,108.66
Naqadeh|523|36.96,45.39
São Sebastião|14|-23.76,-45.41
Būr Fu’ād|400|31.24,32.32
Timóteo|110|-19.58,-42.65
Scunthorpe|30|53.58,-0.65
Tiznit|436|29.70,-9.73
Muntilan|179|-7.58,110.29
Paysandú|1752|-32.32,-58.08
Uman|949|48.75,30.22
Pacatuba|122|-3.98,-38.62
Yan Nawa|58|13.70,100.54
Remedios de Escalada de San Martín|514|-34.73,-58.40
Yudong|1|29.39,106.52
Malout|191|30.21,74.48
Kadi|45|23.30,72.33
Bulungu|586|-4.54,18.60
Balqash|595|46.85,74.98
Guaynabo|1753|18.36,-66.11
Farmington Hills|475|42.49,-83.38
Sarishābāri|1070|24.75,89.83
Fatehjang|11|33.56,72.64
San Tan Valley|188|33.19,-111.53
Mount Pleasant|1379|32.79,-79.86
Athi River|1222|-1.46,36.98
Lagoa Santa|110|-19.63,-43.90
Lambayong|291|6.52,125.04
Konstanz|497|47.66,9.18
Tatebayashi|749|36.25,139.53
Mweka|484|-4.85,21.56
Konin|559|52.22,18.25
Nangen|479|35.41,127.39
Changning|2|28.58,104.92
Vijalpor|45|20.92,72.91
Pozzuoli|349|40.84,14.10
Reşiţa|1754|45.30,21.89
Žilina|1755|49.22,18.74
Palakollu|177|16.52,81.73
Kabalo|1297|-6.05,26.91
Gandakha|201|28.01,67.85
Baudhuinville|1297|-7.08,29.74
Sokcho|814|38.21,128.59
Xiugu|127|27.91,116.78
Himatnagar|45|23.60,72.97
Doğubayazıt|1484|39.55,44.08
Lalupon|83|7.47,4.07
Pilar|514|-34.46,-58.91
Al Ḩurshah|1162|32.76,12.67
Worms|1080|49.63,8.36
Cranston|1195|41.78,-71.44
Ozersk|272|55.76,60.70
Tallaght|318|53.29,-6.37
Rockhampton|105|-23.38,150.51
San Timoteo|174|9.79,-71.07
Yessentuki|664|44.05,42.86
Vitry-sur-Seine|141|48.79,2.40
Largo|322|27.91,-82.79
Naesŏ|316|35.25,128.52
Diyarb Najm|667|30.75,31.44
Dholka|45|22.73,72.44
Aveiro|1756|40.65,-8.65
Ravenna|721|44.41,12.20
Shanting|27|35.08,117.46
Rouissat|1266|31.92,5.35
Madido|136|-15.35,28.37
Klin|1027|56.33,36.73
Getxo|790|43.36,-3.01
Buta|1757|2.79,24.73
Kotkapura|191|30.58,74.83
Fiumicino|130|41.77,12.24
Homestead|322|25.47,-80.48
Junlian|2|28.17,104.51
Lecce|854|40.35,18.17
South Suffolk|644|36.72,-76.59
Avondale|188|33.44,-112.35
Atakpamé|1758|7.53,1.13
Curvelo|110|-18.76,-44.43
Lai Vung|945|10.26,105.59
Mijas|444|36.60,-4.64
Güigüe|190|10.08,-67.78
Bargarh|267|21.33,83.62
Nianzhuang|28|34.30,117.77
Aulnay-sous-Bois|141|48.94,2.49
Kharghar|13|19.05,73.07
Tepeji del Río de Ocampo|981|19.91,-99.34
Kōtari|222|34.92,135.71
Chatham|30|51.38,0.53
Varese|235|45.82,8.83
Tustin|79|33.75,-117.83
Santa Catarina Pinula|324|14.57,-90.50
Bustos|607|14.96,120.92
Samā’il|1759|23.30,57.95
Khemis Miliana|1760|36.26,2.22
Ambalantota|1660|6.12,81.02
Bakhmut|354|48.59,38.00
Bani Yas City|169|24.31,54.63
Água Rasa|110|-20.43,-45.17
Yingjiang|48|24.71,97.94
Elbistan|738|38.21,37.20
Kondoa|408|-4.90,35.78
Serrinha|111|-11.66,-39.01
Mountain View|79|37.39,-122.08
Napa|79|38.30,-122.29
Kairāna|102|29.40,77.21
Brajarajnagar|267|21.82,83.92
Hannō|243|35.85,139.32
Loushanguan|67|28.14,106.82
Somerville|466|42.39,-71.10
Kāmāreddi|42|18.32,78.34
Baoying|28|33.23,119.31
Giugliano in Campania|349|40.93,14.20
Kedungwaru|95|-8.07,111.92
Kendall|322|25.68,-80.32
Lawrence|466|42.71,-71.16
Dashiqiao|29|40.64,122.50
Panshi|50|42.94,126.06
Palwancha|42|17.58,80.68
Neumünster|995|54.07,9.98
Chapadinha|343|-3.74,-43.36
Serpong|114|-6.32,106.66
Meru|1761|0.05,37.66
Piotrków Trybunalski|478|51.41,19.70
Purmerend|418|52.51,4.96
Qŭnghirot|816|43.04,58.84
Alahabad|11|30.88,74.06
Nyeri|1762|-0.42,36.95
Cachoeira do Sul|217|-30.04,-52.89
Xichang|47|21.63,108.95
Gamagōri|129|34.83,137.23
Manmād|13|20.25,74.44
Srikalahasti|177|13.76,79.70
Huanglou|27|36.65,118.61
Dushan|67|25.83,107.53
Kanyama|1159|-7.52,24.17
Vorkuta|1015|67.51,64.07
Sangmélima|1613|2.93,11.98
Três Corações|110|-21.70,-45.25
Xigazê|365|29.25,88.88
Sha Tin Wai|596|22.38,114.20
Hajiawa|361|36.24,44.79
Khewra|11|32.65,73.01
Cung Kiệm|648|21.19,106.16
Ughelli|348|5.49,6.00
Dorsten|317|51.66,6.97
Stockton-on-Tees|30|54.57,-1.32
Tan-Tan|1449|28.44,-11.10
Parma|346|41.40,-81.72
Miabi|144|-6.22,23.39
Drobeta-Turnu Severin|1763|44.63,22.65
New Rochelle|31|40.91,-73.78
San José Pinula|324|14.55,-90.41
Kottagūdem|42|17.55,80.62
Lynchburg|644|37.41,-79.14
Lelystad|1243|52.51,5.47
Medford|467|42.33,-122.88
Telêmaco Borba|156|-24.32,-50.62
Zrenjanin|1108|45.38,20.38
Deerfield Beach|322|26.32,-80.10
Songlou|28|34.57,116.60
Pongch’ŏn-ŭp|1083|38.12,126.20
Bella Vista|514|-34.57,-58.69
San Francisco|860|8.54,125.95
Lerdo|578|25.54,-103.52
Taixing|28|32.17,120.01
Genteng|95|-8.37,114.15
Kidapawan|291|7.01,125.09
Bolenge|641|0.00,18.22
Amstelveen|418|52.30,4.86
Bende|284|5.56,7.63
Kropotkin|357|45.44,40.57
Calarcá|870|4.53,-75.64
Oke Mesi|476|7.82,4.92
Kimpese|674|-5.56,14.43
Khrustalnyi|716|48.14,38.92
Kafanchan|164|9.58,8.29
Edfu|701|24.98,32.88
Pleasanton|79|37.66,-121.87
Tangjiazhuang|49|39.74,118.45
São Roque|14|-23.53,-47.14
Shadrinsk|861|56.09,63.64
Langarūd|513|37.20,50.15
Willowdale|103|43.77,-79.40
Talagang|11|32.93,72.42
Huehuetenango|1764|15.32,-91.47
Senhor do Bonfim|111|-10.46,-40.19
Dosso|1765|13.05,3.19
Lüdenscheid|317|51.22,7.63
Zarzis|1693|33.50,11.11
Caçador|456|-26.78,-51.02
Phuket|1766|7.89,98.40
Kahna Nau|11|31.37,74.37
Polotsk|765|55.49,28.79
Tefé|135|-3.37,-64.72
Nong Prue|1767|14.61,99.46
Sant Cugat del Vallès|182|41.47,2.09
Nawābganj|102|26.93,81.20
Gedangan|95|-7.39,112.73
Cyberjaya|380|2.92,101.66
Yanta|27|36.24,115.67
Bwizibwera|1090|-0.59,30.63
Brooklyn Park|697|45.09,-93.36
Gueckedou|1066|8.57,-10.13
Gokak|33|16.17,74.82
Ceará-Mirim|358|-5.63,-35.43
Mamou|1768|10.38,-12.09
Zhuangyuan|27|37.31,120.83
Tīkamgarh|148|24.74,78.83
Ikom|555|5.97,8.71
Arakkonam|64|13.08,79.67
Wuyang|25|31.99,116.25
Kashihara|107|34.58,135.62
Xiongzhou|4|25.12,114.30
Chaigou|27|36.25,119.62
Būmahen|41|35.73,51.87
Matão|14|-21.60,-48.37
Ponorogo|95|-7.87,111.46
Rosh Ha‘Ayin|947|32.10,34.95
Arāria|183|26.15,87.51
Agulu|202|6.10,7.06
Netrakona|1070|24.88,90.73
Goodyear|188|33.44,-112.36
Kaambooni|1043|-1.64,41.59
Alfenas|110|-21.43,-45.95
Catanzaro|1221|38.88,16.60
Prince George|459|53.92,-122.75
Mossel Bay|61|-34.18,22.15
Nakatsugawa|708|35.48,137.50
New Westminster|459|49.21,-122.91
Kennewick|399|46.21,-119.14
Marburg an der Lahn|469|50.81,8.77
Jāmirdia|1070|24.29,90.40
Russas|122|-4.94,-37.98
Bistriţa|1769|47.13,24.50
Marseille 08|362|43.27,5.38
Cẩm Lệ|250|16.02,108.20
Xinzhou|10|30.87,114.80
Shitanjing|40|39.23,106.34
Coffs Harbour|51|-30.30,153.11
Chiang Rai|1770|19.91,99.83
Deurne|563|51.22,4.47
Sagaing|787|21.88,95.98
Koch Bihār|65|26.33,89.45
Mooka|577|36.43,140.02
Tumen|50|42.97,129.84
Natori-shi|298|38.17,140.88
Avilés|944|43.55,-5.92
Armant|630|25.62,32.54
Kharakvasla|13|18.44,73.78
Gualeguaychú|1007|-33.01,-58.52
Thanhlyin|68|16.78,96.25
Isiolo|1771|0.35,37.58
Vyborg|1689|60.71,28.75
Alameda|79|37.77,-122.26
Palencia|876|42.01,-4.52
Curepipe|1540|-20.32,57.53
Danané|1025|7.26,-8.15
Arona|739|28.10,-16.68
Waliso|638|8.53,37.97
Tupi|291|6.33,124.95
Qinggang|1|29.47,106.24
Hengbei|4|23.88,115.73
Honjō|243|36.24,139.19
Bhadohi|102|25.40,82.57
Torrent|382|39.44,-0.47
Lins|14|-21.68,-49.74
Carlisle|30|54.90,-2.94
Town 'n' Country|322|28.01,-82.58
Bellflower|79|33.88,-118.12
Yishan|27|36.22,118.70
Kātoya|65|23.65,88.13
Youhao|22|47.85,128.84
Joensuu|1772|62.60,29.76
Medininagar|238|24.04,84.07
Wāshīm|13|20.11,77.13
Reutov|1027|55.76,37.86
Bagbera|238|22.76,86.19
Savarkundla|45|21.34,71.30
Bandar-e Emam Khomeyni|378|30.44,49.10
Toyooka|209|35.54,134.82
Putatan|593|5.93,116.06
Chino Hills|79|33.99,-117.76
Bang Kruai|991|13.80,100.47
Denov|1220|38.27,67.90
Bloomington|113|40.48,-88.99
Basoda|148|23.85,77.94
Santa Cruz del Quiché|1384|15.03,-91.15
Daura|1471|11.55,11.41
Al Ḩayy|856|32.17,46.04
Bamban|607|15.27,120.57
Pingyi|27|35.50,117.63
Southall|30|51.51,-0.37
Wulong|1|29.32,107.76
Valvedditturai|1268|9.82,80.17
Goma|905|-1.67,29.23
Linping|16|30.42,120.30
Huai Khwang|58|13.78,100.58
Sirs al Layyānah|954|30.44,30.97
Ilioúpoli|457|37.93,23.77
San Juan|742|-3.78,-73.28
Zahlé|1773|33.85,35.90
Daet|1203|14.11,122.96
Daugavpils|1774|55.88,26.53
Rugby|30|52.37,-1.26
Kashiba|755|34.53,135.71
Alafaya|322|28.56,-81.21
Wa|1669|10.06,-2.50
Vanadzor|1775|40.81,44.50
Kouvola|1776|60.87,26.70
Donggongon|593|5.91,116.10
Szombathely|1777|47.23,16.62
Xixiang|4|22.59,113.89
Matala|505|-14.73,15.03
Colón|1778|9.36,-79.90
Kuacjok|1779|8.30,27.98
Rahat|1057|31.40,34.76
Tanuku|177|16.75,81.68
Gurdaspur|191|32.04,75.40
Castrop-Rauxel|317|51.56,7.31
Marsala|471|37.80,12.44
Ouro Preto|110|-20.39,-43.51
Kizugawa|222|34.74,135.84
Pakse|1780|15.12,105.80
Tome|298|38.71,141.16
Springdale|1148|36.19,-94.13
Luleå|1781|65.58,22.15
Edattala|369|10.06,76.38
Shap Pat Heung|907|22.42,114.04
Marseille 15|362|43.37,5.35
Jardim Botânico|137|-15.87,-47.81
Huankou|28|34.87,116.67
Ciranjang-hilir|114|-6.82,107.26
Linkou|22|45.28,130.27
Nchelenge|1262|-9.35,28.73
Racine|534|42.73,-87.78
Ipiales|728|0.83,-77.64
Roosendaal|1038|51.53,4.47
Hakkâri|1782|37.57,43.74
Ukunda|1185|-4.29,39.56
Bauang|1261|16.53,120.33
Nikkō|577|36.75,139.62
Jaboticabal|14|-21.25,-48.32
Hasselt|563|50.93,5.34
Keningau|593|5.34,116.16
Gateshead|30|54.96,-1.60
Huangmei|10|30.19,116.02
Campo Limpo Paulista|14|-23.21,-46.78
Numan|632|9.46,12.03
Hammond|360|41.58,-87.50
Ītāy al Bārūd|846|30.89,30.67
Milpitas|79|37.43,-121.91
Ouarzazate|1615|30.92,-6.89
Inowrocław|821|52.80,18.26
Ünye|1055|41.14,37.29
Bodhan|42|18.66,77.89
Santo Ângelo|217|-28.30,-54.26
Songling|28|31.19,120.72
Jishui|44|33.73,115.40
Aalst|563|50.94,4.04
Lubin|449|51.40,16.20
Mechelen|563|51.03,4.48
Santa Rosa|217|-27.87,-54.48
Lisburn|788|54.52,-6.04
Welk’īt’ē|1199|8.28,37.78
Bagong Barrio|93|14.67,120.99
Kambar|17|27.59,68.00
Nazareth|1783|32.70,35.30
Mazatenango|1784|14.53,-91.50
Khomeyn|590|33.64,50.08
Shulan|50|44.41,126.95
Balrāmpur|102|27.43,82.19
Tsubame|393|37.66,138.93
Mandela|155|5.55,-0.34
Suva|1665|-18.14,178.43
Jelenia Góra|449|50.90,15.73
Matehuala|428|23.65,-100.64
Gebiley|613|9.70,43.62
Quatre Bornes|1540|-20.26,57.48
Fukuchiyama|222|35.30,135.12
Mungyeong|598|36.59,128.20
Bāramūla|229|34.21,74.34
Paisley|489|55.83,-4.43
Keur Médoune|292|14.76,-15.90
Agua Prieta|388|31.32,-109.54
Canindé|122|-4.36,-39.31
Pesaro|1688|43.91,12.92
Kanasín|273|20.93,-89.56
Cozumel|359|20.50,-86.94
Baicheng|27|36.33,119.78
Wawer|178|52.20,21.18
Aş Şuwayrah|856|32.93,44.78
Siedlce|178|52.17,22.29
Damiao|28|34.26,117.36
Santa Cruz de Barahona|1785|18.21,-71.10
Gary|360|41.59,-87.35
Shūsh|378|32.19,48.24
Karwar|33|14.81,74.13
Ovalle|1295|-30.60,-71.20
Kunitachi|23|35.68,139.44
Seyid Sadiq|361|35.35,45.87
Scranton|198|41.41,-75.66
Şurmān|1162|32.76,12.57
Mafikeng|746|-25.87,25.64
Coyah|1184|9.71,-13.38
Pok Fu Lam|1315|22.27,114.13
Voskresensk|1027|55.31,38.69
Keratsíni|457|37.96,23.62
Baldwin Park|79|34.09,-117.96
Dhuliān|65|24.68,87.95
Yên Hòa|34|21.02,105.79
Hunchun|50|42.87,130.36
Nabari|869|34.62,136.08
Kagoro|164|9.61,8.39
Auburn|399|47.31,-122.23
Rabkavi-Banhatti|33|16.47,75.12
Yalta|808|44.50,34.17
Hassi Bahbah|960|35.07,3.03
Zahir Pir|11|28.81,70.52
Mawāna|102|29.10,77.92
Tsurusaki|614|33.25,131.69
Sarqant|1534|45.41,79.92
Shirpur|13|21.35,74.88
Kiserian|1254|-1.43,36.69
Pirassununga|14|-22.00,-47.43
Valença|43|-22.25,-43.70
Marseille 09|362|43.25,5.41
Puerto Padre|1143|21.20,-76.60
Budge Budge|65|22.48,88.18
Arraiján|1786|8.94,-79.64
La Rochelle|963|46.16,-1.15
Kundla|45|21.34,71.31
Itapetinga|111|-15.25,-40.25
Fishers|360|39.96,-86.01
Shrewsbury|30|52.71,-2.75
Saint Joseph|616|39.77,-94.85
Sandu|97|19.79,109.22
Visnagar|45|23.70,72.55
Liangxiang|3|39.74,116.13
Champigny-sur-Marne|141|48.82,2.49
Melong|239|5.12,9.96
Brookes Point|1082|8.77,117.84
Kannauj|102|27.06,79.92
Zhaodun|28|34.30,117.86
Luxembourg|1787|49.61,6.13
Yenakiyeve|354|48.24,38.20
La Louvière|1160|50.49,4.19
Giảng Võ|34|21.03,105.81
Pančevo|1108|44.87,20.64
Fenghua|16|29.66,121.41
Khajoori Khas|18|28.71,77.26
Rueil-Malmaison|141|48.88,2.19
Neelankarai|64|12.95,80.26
Nagīna|102|29.44,78.44
Caledon|103|43.87,-79.99
Juhaynah|956|26.67,31.50
Biruaca|1056|7.84,-67.52
Vinhedo|14|-23.03,-46.98
Pharr|131|26.19,-98.18
Tianguá|122|-3.73,-40.99
Fuorigrotta|349|40.83,14.20
Fylde|30|53.83,-2.92
Badagara|369|11.60,75.58
Fazilka|191|30.40,74.03
Rheine|317|52.28,7.44
Hujra Shah Muqim|11|30.74,73.82
Bawku|1747|11.06,-0.24
Bunbury|124|-33.33,115.64
Shiki|243|35.83,139.58
Upland|79|34.10,-117.65
Crewe|30|53.10,-2.44
Viçosa|110|-20.75,-42.88
Oss|1038|51.77,5.52
Yaxing|97|19.45,109.26
Yuktae-dong|536|40.02,128.16
Dangkao|199|11.51,104.89
Ciudad Satelite|278|-16.43,-71.53
Antibes|362|43.58,7.12
Yangliuqing|9|39.14,117.00
Stoney Creek|103|43.22,-79.77
Folsom|79|38.68,-121.18
Bebedouro|14|-20.95,-48.48
Basoko|195|1.24,23.62
Odendaalsrus|539|-27.87,26.69
Thawi Watthana|58|13.78,100.38
Electronic City Phase I|33|12.85,77.66
Aira|511|31.77,130.59
Qiuji|28|33.80,118.00
Baytown|131|29.74,-94.98
Sant'Ana do Livramento|217|-30.89,-55.53
Furukawa|298|38.57,140.96
Latina|130|41.47,12.90
Zhlobin|591|52.89,30.02
Mineralnye Vody|664|44.21,43.14
Babahoyo|1116|-1.80,-79.52
Midyat|1347|37.42,41.34
Lae|1788|-6.72,147.00
Matara|1660|5.95,80.54
Manresa|182|41.73,1.82
Nahāvand|565|34.19,48.37
Ramla|947|31.93,34.86
Tuban|95|-6.90,112.06
Thanh Liệt|34|20.97,105.82
Sakon Nakhon|1789|17.16,104.15
Ratnagiri|13|16.99,73.31
Mbabane|1790|-26.32,31.13
Kiyose|23|35.78,139.53
Keshod|45|21.30,70.25
Qingquan|10|30.45,115.26
Viersen|317|51.25,6.39
Esteio|217|-29.86,-51.18
San Ramon|79|37.78,-121.98
Adzopé|1405|6.11,-3.86
Camden|914|39.93,-75.12
Bracknell|30|51.41,-0.75
Shibukawa|749|36.48,139.00
Oleksandriya|1095|48.67,33.12
Konnagar|65|22.71,88.34
Shirbīn|492|31.20,31.52
Yurihonjō|863|39.39,140.06
Ash Shuhadā’|954|30.60,30.90
Lake Charles|760|30.21,-93.20
Chintamani|33|13.40,78.05
Kalamazoo|475|42.29,-85.59
Shouxian|28|34.85,116.46
Paharpur|62|32.11,70.97
Brick|914|40.06,-74.14
Kebomas|95|-7.17,112.63
Cinisello Balsamo|235|45.56,9.21
Itapema|456|-27.09,-48.61
Arlington Heights|113|42.09,-87.98
San Sebastián de los Reyes|89|40.56,-3.63
Plymouth|697|45.01,-93.46
Maymana|1791|35.92,64.78
Delmenhorst|580|53.05,8.63
Lintong|12|34.38,109.21
La Libertad|109|-2.23,-80.91
Doral|322|25.82,-80.36
Ciudad Choluteca|1792|13.31,-87.18
Karangsembung|114|-6.85,108.64
Buchanan|1793|5.88,-10.05
Mashtūl as Sūq|667|30.36,31.38
Sindhnūr|33|15.77,76.76
Sankt Gallen|1794|47.42,9.37
Santo Antônio do Descoberto|208|-15.94,-48.26
Rolândia|156|-23.31,-51.37
Kamensk-Shakhtinsky|290|48.32,40.26
Belovo|537|54.42,86.30
Takefu|970|35.90,136.17
Tarub|179|-6.93,109.17
Waterford|475|42.69,-83.41
Madhubani|183|26.35,86.07
Kageleke|75|37.30,79.60
Kotido|1237|2.98,34.13
Turbat|201|26.00,63.05
Bodināyakkanūr|64|10.01,77.35
Kanjia|27|36.37,119.58
Yinzhu|27|35.88,119.98
Khadki|13|18.56,73.85
Chekhov|1027|55.15,37.46
Bihać|437|44.82,15.87
Souk El Arbaa|186|34.68,-6.00
Battaramulla South|473|6.90,79.92
Warabi|243|35.82,139.69
Sapiranga|217|-29.64,-51.01
Ibiúna|14|-23.66,-47.22
Kita|1180|13.04,-9.49
Gare|141|48.83,2.38
Dhrāngadhra|45|22.99,71.47
Tezpur|334|26.63,92.80
Osijek|1795|45.55,18.69
Piła|559|53.15,16.74
Nevşehir|1796|38.62,34.71
Evanston|113|42.04,-87.69
Gladbeck|317|51.57,6.99
Ode|424|7.79,5.71
Miki|209|34.80,134.98
Manteca|79|37.80,-121.22
Schiedam|364|51.92,4.39
Saint-Maur-des-Fossés|141|48.79,2.49
Srivilliputhur|64|9.51,77.63
Bariq|734|18.93,41.93
Ulu Tiram|367|1.60,103.82
Chaoyang|50|42.66,126.03
Dawbon|1035|16.52,95.60
Benipur|183|26.06,86.15
Ekpé|965|6.39,2.54
Kai|1196|35.68,138.51
East Kilbride|489|55.76,-4.18
Wyoming|475|42.91,-85.71
Kruševac|253|43.58,21.33
Hongch’ŏn|814|37.69,127.89
Kampong Chhnang|1797|12.25,104.67
Trujillo Alto|1798|18.35,-66.01
Shangmei|92|27.74,111.30
Pāloncha|42|17.60,80.71
Igbo-Ukwu|202|6.02,7.02
Mek’ī|638|8.15,38.82
Loveland|425|40.40,-105.07
Rundu|1799|-17.92,19.77
Cheektowaga|31|42.90,-78.75
Hove|30|50.83,-0.17
Concórdia|456|-27.23,-52.03
Crateús|122|-5.18,-40.67
Fuyu|22|47.79,124.46
Virac|1203|13.58,124.24
Pedro Juan Caballero|1800|-22.55,-55.74
Bismarck|1518|46.81,-100.78
Basyūn|515|30.94,30.81
Kpalimé|1758|6.90,0.63
Okegawa|243|36.00,139.56
Kumanovo|1801|42.13,21.72
Katano|107|34.79,135.69
Gela|471|37.07,14.24
Barra do Dande|468|-8.47,13.37
Feriana|1725|34.95,8.57
Katoro|848|-3.00,31.93
Củ Chi|8|10.97,106.49
Sukagawa|769|37.28,140.38
Spijkenisse|364|51.84,4.33
Encarnación|1802|-27.33,-55.87
Aprilia|130|41.59,12.65
Xinying|35|23.31,120.31
Perris|79|33.78,-117.23
Haninge|210|59.17,18.14
Maozhou|4|22.76,113.81
Jaora|148|23.64,75.13
Bethlehem|198|40.63,-75.37
Gävle|1803|60.67,17.14
Arnsberg|317|51.38,8.08
Topi|62|34.07,72.62
Molepolole|1699|-24.41,25.50
Tura|1374|25.51,90.20
Gūdūr|177|14.15,79.85
Albany|584|31.58,-84.16
El Tocuyo|262|9.79,-69.79
Hihyā|667|30.67,31.59
Huilong|28|31.81,121.66
Keren|1804|15.78,38.45
Ubud|450|-8.51,115.27
Nam Cheong|666|22.33,114.15
Beidao|72|34.57,105.89
Troisdorf|317|50.81,7.15
Moroni|1805|-11.70,43.26
Aylesbury|30|51.82,-0.81
Valdemoro|89|40.19,-3.68
Bhalwal|11|32.27,72.90
Ciudad Real|1252|38.99,-3.93
Helmond|1038|51.48,5.66
Yanggu|27|36.11,115.78
Alicia|1274|16.78,121.70
Schaumburg|113|42.03,-88.08
Am Timan|1806|11.04,20.28
Évosmos|850|40.67,22.91
Changnyeong|316|35.54,128.50
Mirpur Mathelo|17|28.02,69.55
Gobernador Gálvez|337|-33.03,-60.64
Jōyō|222|34.84,135.81
Longgang|1|29.70,105.71
Banská Bystrica|1807|48.74,19.15
Asbest|216|57.01,61.46
Narnaul|232|28.04,76.11
Sunāmganj|1036|25.07,91.40
Cannes|362|43.55,7.01
Gastonia|347|35.26,-81.19
Irecê|111|-11.30,-41.86
Hyosha|905|0.70,29.52
Balotra|94|25.83,72.24
Union City|79|37.60,-122.02
Bismil|166|37.85,40.66
Aramoko-Ekiti|661|7.70,5.04
Katori-shi|327|35.90,140.50
Kharar|191|30.75,76.65
Shancheng|27|34.80,116.08
Bilecik|1808|40.14,29.98
Zhangzhai|28|34.62,116.95
Calais|1029|50.95,1.86
Izumiōtsu|107|34.50,135.40
Nanma|27|36.18,118.15
Méagui|729|5.41,-6.56
Iţsā|576|29.24,30.79
Huicheng|25|29.87,118.43
Asti|372|44.90,8.21
Foumbot|748|5.51,10.63
Tatsuno|209|34.83,134.54
Bolingbrook|113|41.70,-88.07
Yadgir|33|16.77,77.14
Bosaso|1164|11.28,49.18
Rāmhormoz|378|31.28,49.60
Kilifi|1508|-3.63,39.85
Harda|148|22.34,77.10
Yuanshang|27|36.77,120.35
Ragusa|471|36.93,14.72
Silao de la Victoria|197|20.94,-101.43
Iowa City|1115|41.66,-91.53
Pilkhua|102|28.71,77.66
Seosan|461|36.78,126.45
Tosu|1048|33.37,130.52
Khalándrion|457|38.02,23.80
Vélez-Málaga|444|36.78,-4.10
Suixi|25|33.89,116.77
Eusébio|122|-3.89,-38.45
Layton|1107|41.06,-111.97
Missouri City|131|29.62,-95.54
Appleton|534|44.26,-88.42
Igbara-Odo|661|7.50,5.06
Zhangzhuang|28|34.52,117.01
Ambājogāi|13|18.73,76.39
Al Qā’im|1079|34.39,40.99
Shelby|475|42.67,-83.03
Fuentes del Valle|189|19.63,-99.14
Imerintsiatosika|1809|-18.98,47.32
Béziers|582|43.34,3.21
Kāpas Herd|18|28.53,77.08
Bafia|248|4.75,11.23
Gucheng Chengguanzhen|10|32.27,111.63
Xianshuigu|9|38.98,117.38
Zaraza|1270|9.35,-65.32
Oriximiná|215|-1.77,-55.87
Fort Myers|322|26.62,-81.84
Inuyama|129|35.38,136.94
Bela|102|25.92,82.00
Ostrowiec Świętokrzyski|1190|50.93,21.39
Sarai Alamgir|11|32.90,73.76
Boynton Beach|322|26.53,-80.07
Wattenscheid|317|51.48,7.14
Bocholt|317|51.84,6.62
Yunyang|44|33.45,112.71
Casoria|349|40.91,14.29
Msalātah|1153|32.58,14.04
Jonesboro|1148|35.84,-90.70
Majene|1810|-3.54,118.97
Kortrijk|563|50.83,3.26
Youssoufia|323|32.25,-8.53
Sipalay|620|9.75,122.40
Gbadolite|1811|4.28,21.00
Rabkavi|33|16.48,75.11
Pistoia|756|43.93,10.92
Chimbas|1438|-31.49,-68.53
Gandia|382|38.97,-0.18
Prilep|1812|41.35,21.55
Ozubulu|202|5.96,6.85
Vlaardingen|364|51.91,4.34
Ifrane|279|33.53,-5.11
Kyōtanabe|222|34.80,135.77
Bundaberg|105|-24.87,152.35
Aku|336|6.71,7.32
Huayuan|127|28.29,117.21
Shibīn al Qanāţir|263|30.31,31.32
Goianésia|208|-15.32,-49.12
Lanxi|16|29.22,119.47
Oudtshoorn|61|-33.60,22.20
Drohobych|325|49.35,23.51
Detmold|317|51.94,8.87
Bawāna|18|28.80,77.03
Al Buraymī|1813|24.25,55.79
Kasama|946|36.38,140.27
Genhe|85|50.78,121.52
Gresik|95|-7.15,112.66
Birobidzhan|1814|48.79,132.92
Oyan|476|8.05,4.77
Shāhābād|102|27.64,79.94
Walvis Bay|1815|-22.96,14.51
Don Carlos|419|7.68,125.00
Sewon|744|-7.88,110.36
Virudhachalam|64|11.51,79.33
Luocheng|2|29.38,104.03
Kabanjahe|119|3.10,98.49
Rapid City|1259|44.08,-103.23
Necochea|514|-38.55,-58.74
Chāndpur|102|29.13,78.27
Cao Bằng|1816|22.67,106.26
Târgu Jiu|1817|45.05,23.28
Bat Khela|62|34.62,71.97
Jega|1576|12.22,4.38
Warner Robins|584|32.62,-83.63
Cosmópolis|14|-22.65,-47.20
Heguan|27|36.89,118.57
Solok|338|-0.80,100.66
Kāsipālaiyam|64|11.32,77.71
Rochester Hills|475|42.66,-83.15
Viana|574|-20.39,-40.50
Chibuto|1329|-24.69,33.53
Sikandarābād|102|28.45,77.70
Asaba|348|6.20,6.73
Chilca|639|-12.09,-75.21
Ohafia-Ifigh|284|5.61,7.81
Juegang|28|32.32,121.19
Lost Mountain|584|33.94,-84.70
Virudunagar|64|9.59,77.96
Bonao|1818|18.94,-70.41
Khlong San|58|13.73,100.51
Yoshikawa|243|35.89,139.84
Belek|240|36.86,31.07
Decatur|113|39.84,-88.95
Tatvan|1819|38.49,42.28
General Roca|1647|-39.03,-67.58
Kawit|345|14.44,120.90
Fada N'gourma|1820|12.06,0.36
Peterhof|55|59.88,29.90
Shostka|982|51.86,33.47
Pierrefonds-Roxboro|173|45.50,-73.84
Pacajus|122|-4.17,-38.46
Taman Senai|367|1.60,103.64
Dazaifu|194|33.51,130.52
Southfield|475|42.47,-83.22
Richard-Toll|992|16.46,-15.70
Pattukkottai|64|10.42,79.32
Siemianowice Śląskie|901|50.33,19.03
Negēlē|638|5.32,39.58
Mayagüez|1821|18.20,-67.14
Néa Smýrni|457|37.95,23.71
Ţāmiyah|576|29.48,30.96
Joypur Hāt|409|25.10,89.03
Ishioka|946|36.18,140.27
Gaspar|456|-26.93,-48.96
Majalengka|114|-6.84,108.23
Pusad|13|19.91,77.58
Berdychiv|971|49.89,28.58
Sihanoukville|1822|10.61,103.53
Ratchathewi|58|13.76,100.53
Alegrete|217|-29.78,-55.79
Jatibarang|114|-6.47,108.32
Beled Hawo|1823|3.93,41.88
Shixing|4|24.95,114.07
Koch'ang|479|35.43,126.70
Rubí|182|41.49,2.03
Zlín|1824|49.23,17.67
Jurong East|52|1.33,103.74
Dongdu|27|35.85,117.70
Balanga|607|14.68,120.54
San Juan de la Maguana|1825|18.81,-71.23
Bayreuth|213|49.95,11.58
Oyem|1826|1.60,11.58
Rābigh|63|22.80,39.03
Lappeenranta|1827|61.06,28.19
Ostrów Wielkopolski|559|51.66,17.81
Saint George|1107|37.10,-113.58
Padre Las Casas|1034|-38.76,-72.60
Caserta|349|41.07,14.33
Bethal|747|-26.46,29.47
Krathum Baen|1828|13.65,100.26
Nanyuki|1829|0.01,37.07
New Britain|1357|41.66,-72.78
Tindivanam|64|12.23,79.66
Dongkan|28|34.00,119.83
Chopda|13|21.25,75.30
Minusinsk|299|53.70,91.71
Paine|60|-33.81,-70.74
Almelo|1333|52.36,6.66
Thaba Nchu|539|-29.21,26.84
Selva Alegre|278|-16.37,-71.53
Hương Trà|234|16.53,107.48
Huangchuan|44|32.14,115.04
Georgiyevsk|664|44.15,43.47
Daytona Beach|322|29.21,-81.02
Yelabuga|261|55.76,52.04
Franklin|441|35.93,-86.87
Naro-Fominsk|1027|55.39,36.73
Sitrah|1359|26.15,50.62
Wusu|75|44.43,84.68
Talā|954|30.68,30.94
Lanxi|22|46.26,126.28
Guamúchil|389|25.46,-108.08
Tailândia|215|-2.95,-48.95
Miyang|48|24.40,103.44
Ferkessédougou|655|9.59,-5.19
Taliparamba|369|12.04,75.36
Hekinan|129|34.88,136.98
Jiangzhuang|27|36.49,119.79
Beichengqu|85|40.44,113.15
Gongju|461|36.46,127.12
Arua|1237|3.02,30.91
Candeias|111|-12.67,-38.55
Socopó|718|8.23,-70.82
Sangāreddi|42|17.62,78.09
Shumen|1830|43.27,26.92
Venado Tuerto|337|-33.75,-61.97
Pālghar|13|19.70,72.77
Maroúsi|457|38.05,23.80
Kalima|1297|-5.49,28.22
Bangkok Yai|58|13.72,100.48
Xinzhi|56|36.50,111.70
Turlock|79|37.49,-120.85
Dharapuram|64|10.74,77.53
Abancay|1831|-13.63,-72.88
Temple|131|31.10,-97.34
Licheng|28|31.43,119.48
Sobradinho|137|-15.65,-47.79
Adelaide Hills|221|-34.91,138.71
Guanajuato|197|21.02,-101.26
Cascavel|122|-4.13,-38.24
Suva Reka|1260|42.36,20.82
Radès|1500|36.77,10.27
K’olīto|1199|7.32,38.08
Chiryū|129|35.00,137.03
Ash Shafā|63|21.07,40.32
Apple Valley|79|34.50,-117.19
Sagay|620|10.94,123.42
Kiryat Gat|1057|31.61,34.76
Sarnia|103|42.98,-82.40
Kyosai|316|34.85,128.59
Mysłowice|901|50.21,19.17
Payyanur|369|12.09,75.20
Ōtawara|577|36.87,140.03
Casa Nova|111|-9.17,-40.98
Nizwá|1759|22.93,57.53
Zhoucheng|27|35.91,116.31
Sault Ste. Marie|103|46.52,-84.33
Sakrand|17|26.14,68.27
Itapira|14|-22.44,-46.82
Thị Trấn Mạo Khê|948|21.06,106.59
Mariano Roque Alonso|1060|-25.21,-57.53
Rio do Sul|456|-27.21,-49.64
Larnaca|1832|34.92,33.63
Purley|30|51.34,-0.11
Bandar Saujana Utama|380|3.21,101.48
Al Līth|63|20.15,40.27
Lynwood|79|33.93,-118.21
La Paz|607|15.44,120.73
Waukesha|534|43.01,-88.23
Le Bardo|439|36.81,10.13
Gouda|364|52.02,4.71
Sheopur|148|25.66,76.70
Channapatna|33|12.65,77.21
Bothaville|539|-27.39,26.62
Araranguá|456|-28.94,-49.50
Antalaha|1695|-14.90,50.28
Caidian|10|30.58,114.03
Busia|1833|0.47,34.11
Canton|346|40.80,-81.38
Guildford|30|51.24,-0.57
Koyilandy|369|11.44,75.69
Mbouda|748|5.63,10.25
Afikpo|1418|5.89,7.94
Landshut|213|48.53,12.16
Santa Lucía|739|27.91,-15.54
Gulfport|1332|30.37,-89.09
Panzos|1120|15.40,-89.64
Sunzha|1283|43.32,45.05
Santa Isabel do Pará|215|-1.30,-48.16
Amatitlán|324|14.48,-90.63
Castro|156|-24.79,-50.01
Saint John|1709|45.27,-66.06
São Sebastião do Paraíso|110|-20.92,-46.99
Farīdpur|102|28.21,79.54
Tando Jam|17|25.43,68.53
Yüksekova|1782|37.57,44.29
Birkhadem|126|36.71,3.05
Zaandam|418|52.44,4.83
Borås|500|57.72,12.94
Shakhtarsk|354|48.06,38.44
Mānikganj|20|23.86,90.01
Esbjerg|1224|55.47,8.45
Bouar|1834|5.93,15.60
Migori|1835|-1.06,34.47
Barauni|183|25.47,85.98
Yawata|222|34.87,135.70
Apomu|476|7.35,4.18
Minami-Alps|1196|35.62,138.46
Xiuyan|29|40.29,123.27
Érd|1836|47.39,18.91
Dārayyā|1558|33.46,36.23
Delgado|566|13.72,-89.17
Pawtucket|1195|41.88,-71.38
Chernogorsk|1215|53.83,91.31
Lauderhill|322|26.14,-80.21
Rock Hill|1379|34.92,-81.03
Khanabad|1293|36.68,69.11
Sragen|179|-7.43,111.02
Luohuang|1|29.35,106.44
Madīnat as Sādāt|846|30.37,30.51
Tākestān|812|36.07,49.70
Campo Formoso|111|-10.51,-40.32
Dias d'Ávila|111|-12.61,-38.30
Fuengirola|444|36.54,-4.62
Solana|1274|17.65,121.69
Shangsi|47|22.16,107.98
Fiditi|83|7.71,3.92
Silver Spring|517|38.99,-77.03
Barnsley|30|53.55,-1.48
Qarasu|75|44.20,80.42
Tokmok|1837|42.84,75.30
Yumbo|123|3.58,-76.49
Borongan|977|11.61,125.43
Yukuhashi|194|33.73,130.98
Medenine|1693|33.35,10.51
Triyuga|1018|26.79,86.70
Shahrixon|414|40.71,72.06
Oroquieta|419|8.49,123.80
Upington|1380|-28.45,21.26
Trujillo|1019|9.37,-70.44
Don Torcuato|514|-34.49,-58.63
Zelenogorsk|299|56.11,94.59
West Gulfport|1332|30.40,-89.09
Lowestoft|30|52.48,1.75
Krishnagiri|64|12.52,78.21
Parys|539|-26.90,27.46
Agios Dimitrios|457|37.93,23.73
Sopur|229|34.29,74.47
Yalova|1838|40.66,29.28
Winneba|1119|5.35,-0.62
Szolnok|1839|47.18,20.20
Changtu|29|42.78,124.10
Ban Ko Sire|1766|7.89,98.43
Växjö|1840|56.88,14.81
Huashan|28|34.63,116.74
Ilidža|437|43.83,18.31
Lüneburg|580|53.25,10.42
Tôlanaro|1841|-25.03,46.98
El Pueblito|196|20.54,-100.44
Flower Mound|131|33.01,-97.10
Stargard|720|53.34,15.05
Cremona|235|45.13,10.02
Rāyagada|267|19.17,83.41
Serendah|380|3.36,101.60
Anlu|10|31.26,113.68
Guasave|389|25.57,-108.47
Fernandópolis|14|-20.28,-50.25
Yilan|22|46.32,129.56
Zahirābād|42|17.68,77.61
Sur|1842|22.57,59.53
Linjiang|1|31.10,108.22
Carpi|721|44.78,10.88
Khopoli|13|18.79,73.35
San Francisco del Rincón|197|21.02,-101.86
Centreville|644|38.84,-77.43
Ratangarh|94|28.08,74.62
Lafayette|360|40.42,-86.88
Moanda|1425|-1.57,13.20
Hala|17|25.81,68.42
Mārkāpur|177|15.74,79.27
Passaic|914|40.86,-74.13
Guiping|47|23.39,110.07
Gemlik|91|40.43,29.16
Tenri|755|34.58,135.83
Riverview|322|27.87,-82.33
Sougueur|1231|35.19,1.50
Redlands|79|34.06,-117.18
Orita-Eruwa|83|7.56,3.44
Zográfos|457|37.98,23.77
Missoula|1531|46.87,-113.99
Rancho Cordova|79|38.59,-121.30
Farshūţ|630|26.06,32.16
Celle|580|52.62,10.08
Bolpur|65|23.66,87.70
Panjim|1607|15.50,73.83
Rānāghāt|65|23.18,88.57
Horizonte|122|-4.10,-38.49
Tanabe|745|33.73,135.37
Tamoios|43|-22.72,-42.03
Doba|1843|8.66,16.85
Hongwŏn|536|40.03,127.96
Aubervilliers|141|48.92,2.38
Indaial|456|-26.90,-49.23
Wilmington|1844|39.75,-75.55
Al Ghanāyim|564|26.88,31.33
Kuandian|29|40.73,124.78
Gwadar|201|25.12,62.33
Kiến Hưng|34|20.96,105.79
Musashimurayama|23|35.74,139.43
Shenzhen City Centre|4|22.54,114.08
Vila Nova de Gaia|994|41.12,-8.61
Aïn Temouchent|1845|35.30,-1.14
Uwajima|583|33.22,132.56
Ejura|118|7.39,-1.36
Poyang|127|28.99,116.67
Yongfeng|92|27.45,112.17
Lahraouyine|82|33.54,-7.53
Kopeysk|272|55.12,61.62
Eha Amufu|336|6.66,7.76
Fatehābād|232|29.52,75.46
Bāpatla|177|15.90,80.47
Södertälje|210|59.20,17.63
Gongchangling|29|41.12,123.45
Beypore|369|11.17,75.81
Bir el Ater|1182|34.74,8.06
Jimo|27|36.39,120.46
Malumfashi|451|11.79,7.62
Cổ Đô|34|21.28,105.36
Janaúba|110|-15.80,-43.31
Koppal|33|15.35,76.15
Buenavista|860|8.98,125.41
Al Qanāyāt|667|30.62,31.46
Pala|1846|9.36,14.91
Tongyeong|316|34.85,128.43
Badvel|177|14.75,79.06
Antanifotsy|973|-19.65,47.32
Dialakorodji|1439|12.70,-7.96
Sherwood Park|245|53.52,-113.32
Dādri|102|28.55,77.55
Chingford|30|51.63,0.00
Samar|329|48.63,35.26
Thenkasi|64|8.96,77.32
New Braunfels|131|29.70,-98.12
Pabianice|478|51.66,19.35
Altamura|854|40.83,16.55
Berekum|1644|7.45,-2.58
Suratgarh|94|29.32,73.90
Santa María Chimalhuacán|189|19.42,-98.95
Mariano|419|8.83,125.12
Auraiya|102|26.47,79.51
Lamezia Terme|1221|38.96,16.31
Vol’sk|374|52.04,47.38
Bailundo|642|-9.57,15.99
Halmstad|1847|56.67,12.86
Cherry Hill|914|39.93,-75.03
Baiquan|22|47.61,126.08
Beloretsk|293|53.96,58.40
Palani|64|10.45,77.52
Benidorm|382|38.54,-0.13
Contramaestre|540|20.30,-76.24
Nabeul|1585|36.46,10.74
Ishimbay|293|53.45,56.04
Alamata|637|12.42,39.56
Capanema|215|-1.20,-47.18
Pagar Alam|170|-4.03,103.25
Grande Prairie|245|55.17,-118.80
Linares|288|24.86,-99.57
Bayramaly|1275|37.62,62.17
Jiangyan|28|32.51,120.14
Maidenhead|30|51.52,-0.72
Shiguai|85|40.71,110.29
Faro|1848|37.02,-7.93
Maebaru-chūō|194|33.56,130.20
Eniwa|154|42.89,141.58
Flagstaff|188|35.20,-111.65
Rittō|796|35.03,136.00
Chivacoa|1133|10.16,-68.89
Farroupilha|217|-29.23,-51.35
Anan|955|33.92,134.65
Martil|309|35.62,-5.28
Danao|333|10.52,124.03
Gniezno|559|52.53,17.58
Brumado|111|-14.20,-41.67
Alphen aan den Rijn|364|52.13,4.66
Kadirli|1147|37.37,36.10
Goya|793|-29.14,-59.26
Châu Đốc|633|10.70,105.12
Phaya Thai|58|13.78,100.54
Dārāb|260|28.75,54.54
Şirvan|1849|39.94,48.93
Schweizer-Reneke|746|-27.19,25.33
Adler|357|43.43,39.92
Dimbokro|929|6.65,-4.71
Fuyang|16|30.05,119.95
Faranah|1537|10.04,-10.74
Haining|16|30.54,120.69
Alcalá de Guadaira|444|37.34,-5.84
Shankou|47|21.60,109.72
Chapayevsk|283|52.98,49.71
Stafford|30|52.81,-2.12
Mauban|345|14.19,121.73
Tsurugashima|243|35.96,139.40
Nallūr|64|11.10,77.39
Taungdwingyi|1465|20.01,95.55
Inaruwa|1018|26.61,87.15
Indang|345|14.20,120.88
Muncie|360|40.19,-85.39
Mineiros|208|-17.57,-52.55
Pan’an|72|34.75,105.11
Grajaú|343|-5.82,-46.14
Cahama|1497|-16.29,14.31
Bamberg|213|49.90,10.90
Khāliş|1246|33.81,44.53
Ayvalık|1033|39.32,26.69
Uxbridge|30|51.55,-0.48
Baikonur|1850|45.62,63.32
Shubarsu|1063|42.49,69.41
Rabwah|11|31.76,72.91
Fordon|821|53.15,18.17
Vikindu|962|-7.01,39.30
Raha|779|-4.84,122.72
Duyên Hải|1301|9.63,106.49
Weston|322|26.10,-80.40
Imola|721|44.36,11.71
Aigáleo|457|37.98,23.68
Izmayil|350|45.35,28.84
Mengcheng Chengguanzhen|25|33.27,116.57
San Joaquín|190|10.26,-67.79
Abhar|767|36.15,49.22
Xinhe|27|36.92,119.59
Moquegua|1851|-17.20,-70.94
Shima|1|28.99,105.92
Güira de Melena|1852|22.80,-82.51
Chamrajnagar|33|11.92,76.94
Mertoyudan|179|-7.52,110.23
Consolación del Sur|1204|22.51,-83.51
Mīthepur|18|28.50,77.32
Vaasa|1853|63.10,21.62
Segamat|367|2.51,102.82
Rājbirāj|951|26.54,86.75
Ciro|1199|7.83,38.23
Mérignac|963|44.84,-0.65
Bondowoso|95|-7.91,113.82
Satpayev|1589|47.90,67.54
Santa Cruz de Mara|174|10.79,-71.69
Māngrol|45|21.12,70.11
Kahror Pakka|11|29.62,71.91
Kladno|1854|50.15,14.10
Kaura Namoda|1064|12.59,6.59
Basavakalyan|33|17.87,76.95
Planeta Rica|599|8.41,-75.59
Āsosa|1855|10.07,34.53
Las Piedras|1856|-34.73,-56.22
Pul Pehlad|18|28.50,77.29
Tacarigua|190|10.09,-67.92
Abū ‘Arīsh|1058|16.97,42.83
Khāsh|542|28.22,61.22
Fengping|48|24.40,98.52
Brossard|173|45.45,-73.47
Chāībāsa|238|22.55,85.80
Dougnane|851|14.96,-16.87
Tournai|1160|50.61,3.39
Yokota|23|35.75,139.38
Linares|1171|-35.85,-71.59
Rhondda|752|51.66,-3.45
Biguaçu|456|-27.49,-48.66
Karonga|1005|-9.93,33.93
Frederick|517|39.41,-77.41
Fuefuki|1196|35.64,138.64
Frontera|421|26.93,-101.45
Minamiarupusu|1196|35.61,138.46
Villa Carlos Paz|143|-31.42,-64.49
Pasco|399|46.24,-119.10
Mobārakeh|204|32.35,51.50
Thanlyin|68|16.77,96.25
Dobrich|1857|43.56,27.83
Chengxian Chengguanzhen|72|33.75,105.73
Pittsburg|79|38.03,-121.88
Luquembo|642|-10.74,17.72
Núi Thành|250|15.43,108.66
Sayyān|1858|15.17,44.32
Tripunittura|369|9.94,76.33
Bongabon|607|15.63,121.14
Gujar Khan|11|33.25,73.30
Xininglu|75|44.34,84.90
Chuhar Kana|11|31.75,73.80
Palatine|113|42.11,-88.03
Kampung Baru Balakong|380|3.03,101.75
Toyoake|129|35.04,137.00
Bitola|1859|41.03,21.34
Ambovombe|1860|-25.18,46.09
Shājāpur|148|23.43,76.28
Anseong|265|37.01,127.27
Xuantan|2|29.21,105.57
Jiehu|27|35.54,118.45
Bargny|115|14.70,-17.23
Ōdate|863|40.27,140.56
Suwałki|884|54.11,22.93
Mettupalayam|64|11.30,76.93
North Richland Hills|131|32.83,-97.23
San Leonardo|607|15.36,120.96
Union City|914|40.78,-74.02
Kissimmee|322|28.30,-81.42
Linjiang|50|41.81,126.91
Hunedoara|1861|45.75,22.90
Sunām|191|30.13,75.80
Tantou|66|26.03,119.60
Bhawānipatna|267|19.91,83.17
Sōja|427|34.68,133.75
Mindelo|1862|16.89,-24.98
Ostend|563|51.22,2.93
Nganjuk|95|-7.61,111.90
Sint-Niklaas|563|51.17,4.14
Calauag|345|13.96,122.29
Xiaoshi|29|41.30,124.12
Ziauddin Pur|18|28.71,77.28
Lençóis Paulista|14|-22.60,-48.80
Boconó|1019|9.25,-70.25
Magalang|607|15.22,120.66
Ihnāsyā al Madīnah|936|29.09,30.94
Jamkhandi|33|16.50,75.29
Bogale|1035|16.29,95.40
Güines|1863|22.84,-82.03
Royal Tunbridge Wells|30|51.13,0.26
Walnut Creek|79|37.91,-122.06
Ad Dilinjāt|846|30.83,30.54
Koson|923|39.04,65.58
Cantaura|386|9.31,-64.36
Granada|837|3.55,-73.71
Inongo|1864|-1.93,18.29
Hoorn|418|52.64,5.06
Basmat|13|19.33,77.16
Libon|1203|13.30,123.44
Assen|1865|53.00,6.56
Chulucanas|486|-5.09,-80.16
Tuymazy|293|54.61,53.71
Taj Pul|18|28.49,77.31
Enugu-Ukwu|202|6.17,7.01
Cordova|441|35.16,-89.78
Moriya|946|35.93,140.00
Itō|396|34.97,139.08
Yachimata|327|35.65,140.32
Cabedelo|383|-6.98,-34.83
Venâncio Aires|217|-29.61,-52.19
Ponferrada|876|42.55,-6.60
Itapecuru Mirim|343|-3.39,-44.36
Jinjiang|97|19.74,110.01
Lupon|165|6.90,126.01
Gion|274|34.43,132.47
Idah|611|7.11,6.74
Yunmen|1|30.08,106.32
Lys’va|326|58.11,57.81
Knysna|61|-34.04,23.05
Wushan|72|34.72,104.89
Kayamkulam|369|9.18,76.50
Mount Vernon|31|40.91,-73.84
Darya Khan|11|31.78,71.10
Dharmapuri|64|12.13,78.16
Heishan|29|41.69,122.11
Conroe|131|30.31,-95.46
Borisoglebsk|306|51.37,42.10
Obonoma|142|4.71,6.79
Dothan|1110|31.22,-85.39
Sosnovyy Bor|1689|59.90,29.09
Feodosiya|808|45.03,35.38
Aschaffenburg|213|49.98,9.15
Bouïra|1866|36.37,3.90
Chinchiná|662|4.98,-75.60
Ouricuri|187|-7.88,-40.08
Tsuruga|970|35.65,136.06
Hämeenlinna|1867|61.00,24.46
Waterloo|1115|42.49,-92.34
Tanauan|345|14.09,121.15
Pengcheng|49|36.43,114.17
Wenjiang|2|28.39,104.56
Al Balyanā|956|26.24,32.00
Rivas-Vaciamadrid|89|40.33,-3.51
Sheki|1868|41.19,47.17
Nakivale Refugee Camp|1090|-0.74,31.00
Maple Grove|697|45.07,-93.46
Baranoa|271|10.79,-74.92
Shima|66|24.45,117.81
Aparri|1274|18.36,121.64
Bīsalpur|102|28.29,79.80
Peruíbe|14|-24.32,-47.00
Ninghai|16|29.29,121.42
Framingham|466|42.28,-71.42
San Isidro|1214|-12.10,-77.04
Icó|122|-6.40,-38.86
Sabae|970|35.95,136.18
Al Faḩāḩīl|480|29.08,48.13
Saldanha|61|-33.01,17.94
Adrar|1869|27.87,-0.29
Issia|682|6.49,-6.59
Dolgoprudnyy|1027|55.95,37.50
Formiga|110|-20.46,-45.43
Söke|1289|37.75,27.41
Altagracia de Orituco|1270|9.86,-66.38
Nghĩa Lộ|1435|21.60,104.52
Attili|177|16.70,81.60
Ina|751|35.83,137.95
Redondo Beach|79|33.85,-118.39
Corby|30|52.50,-0.69
Aïn Harrouda|82|33.64,-7.45
Guiglo|1025|6.54,-7.49
Cadereyta Jiménez|288|25.59,-100.00
Majadahonda|89|40.47,-3.87
Bossier City|760|32.52,-93.73
Cumbum|64|9.74,77.28
Morón|190|10.49,-68.20
Neubrandenburg|1170|53.56,13.26
Artemisa|1852|22.81,-82.76
Valle de Santiago|197|20.39,-101.19
Sanlúcar de Barrameda|444|36.78,-6.35
Bir el Djir|390|35.72,-0.55
Bungoma|1870|0.56,34.56
Macenta|1066|8.54,-9.47
Amparo|14|-22.70,-46.76
Munnar|369|10.09,77.06
Balanbale|1507|5.77,45.76
Panipat Taraf Makhdum Zadgan|232|29.42,76.99
Cadereyta|288|25.58,-99.98
Bourges|1383|47.08,2.40
Yorba Linda|79|33.89,-117.81
Nābha|191|30.38,76.15
Ardeşen|1510|41.19,40.98
Chaihe|22|44.76,129.68
Budyonnovsk|664|44.78,44.17
Bihāt|183|25.43,86.02
Minggang|44|32.46,114.05
Tangzhai|25|34.43,116.59
Xunyang|12|32.82,109.37
Barberton|747|-25.79,31.05
Samāstipur|183|25.86,85.78
Calbayog City|977|12.07,124.60
Belogorsk|1071|50.91,128.51
Hashima|708|35.33,136.68
Kāranja|13|20.48,77.49
Stróvolos|1158|35.15,33.33
Campiña|444|38.22,-2.98
Yanghe|40|38.28,106.25
Gode|608|5.95,43.55
Concepción del Uruguay|1007|-32.48,-58.23
San Mateo Atenco|189|19.26,-99.53
Nahariyya|1783|33.01,35.10
Angat|607|14.93,121.03
Woodbury|697|44.92,-92.96
San Fernando|831|-8.40,-74.54
Tanjung Selor|986|2.84,117.37
Conceição do Coité|111|-11.56,-39.28
Dongfeng|50|42.67,125.53
Roman|1604|46.92,26.93
Sītāmarhi|183|26.59,85.49
Bârlad|1871|46.23,27.67
Blagoevgrad|1872|42.01,23.10
Deva|1861|45.88,22.90
Kamuli|1563|0.95,33.12
Xo‘jayli Shahri|816|42.41,59.45
Rājsamand|94|25.07,73.88
Kaga|626|36.30,136.33
Tamano|427|34.52,133.95
Quillota|811|-32.88,-71.25
Eau Claire|534|44.81,-91.50
Jiang’an|2|28.73,105.07
Baladrūz|1246|33.70,45.08
Saraburi|1873|14.53,100.92
Ishim|406|56.11,69.49
Zhenlai|50|45.85,123.20
Waldorf|517|38.62,-76.94
Dessau|1021|51.84,12.25
Malkāpur|13|20.89,76.20
La Carlota|620|10.42,122.92
Santo Domingo Tehuantepec|988|16.32,-95.24
Shuangfengqiao|1|29.72,106.63
Apac|1237|1.98,32.54
Dāmghān|1280|36.17,54.34
Mococa|14|-21.47,-47.00
Hwadae|830|40.84,129.50
Ji’an|50|41.13,126.19
Songjianghe|50|42.19,127.48
Ede|1238|52.03,5.66
Davis|79|38.54,-121.74
Subic|607|14.88,120.23
Şırnak|1419|37.51,42.45
Tsushima|129|35.17,136.72
Yan Besar|552|5.80,100.37
Pālang|20|23.22,90.35
Modāsa|45|23.46,73.30
Glen Burnie|517|39.16,-76.62
Banepā|226|27.63,85.52
Agbor|348|6.25,6.19
Camarillo|79|34.22,-119.04
Jaisalmer|94|26.92,70.90
Xaçmaz|1874|41.46,48.81
Luorong|47|24.41,109.61
Tomé-Açu|215|-2.42,-48.15
Kovel|1106|51.22,24.70
Victoria|131|28.81,-97.00
Trapani|471|38.02,12.54
Paignton|30|50.44,-3.57
Rosales|1261|15.89,120.63
Lüeyang Chengguanzhen|12|33.33,106.15
Tejen|1875|37.38,60.51
Gaithersburg|517|39.14,-77.20
Babati|1876|-4.22,35.75
Shorkot|62|31.91,70.88
Wenling|16|28.38,121.38
Chaguanas|1877|10.52,-61.42
Buldāna|13|20.53,76.18
Montemorelos|288|25.19,-99.83
Omīdīyeh|378|30.76,49.70
Liepāja|1878|56.50,21.01
Huajing|0|31.12,121.45
Dhenkānāl|267|20.66,85.60
Ezza-Ohu|1418|6.44,8.08
Ixtapa-Zihuatanejo|462|17.64,-101.55
Rossendale|30|53.68,-2.28
Fuqing|66|25.73,119.37
Urun-Islāmpur|13|17.05,74.27
Caohe|10|30.23,115.43
Eskilstuna|1879|59.37,16.51
Jacksonville|347|34.75,-77.43
Kiyosu|129|35.22,136.83
Kostyantynivka|354|48.53,37.71
Gaoliu|27|36.80,118.50
Gopālganj|183|26.47,84.44
City of Isabela|252|6.70,121.97
Breu Branco|215|-4.00,-49.51
Bongaigaon|334|26.48,90.56
Xinzhou|97|19.71,109.31
Zadar|1880|44.12,15.23
Sangamner|13|19.57,74.21
San Luis|540|20.19,-75.85
Caicara del Orinoco|328|7.64,-66.17
Pingzhuang|85|42.04,119.29
South San Francisco|79|37.65,-122.41
Sousa|383|-6.76,-38.23
Kstovo|257|56.15,44.20
Shiojiri|751|36.10,137.97
Lippstadt|317|51.67,8.34
Oum el Bouaghi|1536|35.88,7.11
Tomaszów Mazowiecki|478|51.53,20.01
Tabatinga|135|-4.23,-69.94
Tianliu|27|37.00,118.78
Minchinabad|11|30.16,73.57
Lushar|120|36.48,101.56
Ödemiş|100|38.23,27.97
Wanggou|28|34.67,116.49
Fengkou|10|30.08,113.33
Néa Ionía|457|38.04,23.76
Hāveri|33|14.79,75.40
Dolores Hidalgo|197|21.16,-100.93
Shajing Town|4|22.74,113.81
Kenner|760|29.99,-90.24
Melati|744|-7.73,110.37
Santa Cruz Xoxocotlán|988|17.03,-96.74
Aalen|497|48.84,10.09
Washington|30|54.90,-1.52
Saint-Nazaire|832|47.28,-2.22
Fukutsu|194|33.78,130.49
Przemyśl|1169|49.78,22.77
Estepona|444|36.43,-5.15
Nunukan|986|4.14,117.65
Mannargudi|64|10.67,79.45
Dinslaken|317|51.56,6.74
Nizhyn|912|51.05,31.89
Rockville|517|39.08,-77.15
Liuhe|50|42.28,125.75
Jackson|441|35.61,-88.81
Embu-Guaçu|14|-23.83,-46.81
Târgovişte|1881|44.93,25.46
Kashima-shi|946|35.97,140.64
Abū al Maţāmīr|846|30.91,30.17
Yuba City|79|39.14,-121.62
Hanyin Chengguanzhen|12|32.89,108.50
Tataouine|1882|32.93,10.45
Jhālāwār|94|24.60,76.16
Solna|210|59.36,18.00
Aleksin|609|54.50,37.07
Portland|1883|43.66,-70.26
Sidi Aïssa|1424|35.89,3.77
Palo Alto|79|37.44,-122.14
Saiki|614|32.95,131.90
Wacheng Neighborhood|44|33.78,114.52
Seinäjoki|1884|62.79,22.83
Tarn Taran|191|31.45,74.93
General Pico|1603|-35.66,-63.76
Neuwied|1080|50.43,7.47
Ferrol|887|43.48,-8.23
Casas Adobes|188|32.32,-111.00
Phúc Lợi|34|21.05,105.93
Bajos de Haina|1330|18.42,-70.03
Marysville|399|48.05,-122.18
Duoba|120|36.66,101.53
Siddipet|42|18.10,78.85
Unna|317|51.54,7.69
Shaozhuang|27|36.75,118.32
Dambulla|1559|7.86,80.65
Trang|1885|7.56,99.61
Baní|1886|18.28,-70.33
Sayhāt|259|26.48,50.05
Tēpī|1887|7.20,35.45
Bakıxanov|128|40.42,49.97
Karlskrona|1888|56.16,15.59
Dinalupihan|607|14.88,120.45
Bellampalli|42|19.06,79.49
Focșani|1889|45.70,27.18
South Jordan|1107|40.56,-111.93
Santa Cruz|607|15.77,119.91
Tailai|22|46.39,123.41
Lishi|1|29.08,106.26
Quartu Sant'Elena|1352|39.23,9.25
La Mohammedia|439|36.67,10.16
Jidd Ḩafş|1359|26.22,50.55
Chengyang|27|35.58,118.83
Sanchazi|50|42.08,126.60
Fort McMurray|245|56.73,-111.38
Kurihara|298|38.75,141.00
Daxu|28|34.28,117.55
Oshkosh|534|44.02,-88.54
Ramos Arizpe|421|25.54,-100.95
Aflao|1434|6.12,1.19
Qaraqash|75|37.27,79.73
Barbil|267|22.10,85.38
Taihe|1|30.10,106.05
Koratla|42|18.82,78.71
North Little Rock|1148|34.77,-92.27
Lianyuan|92|27.69,111.66
Goba|638|7.02,39.98
Stalowa Wola|1169|50.58,22.05
Mansehra|62|34.33,73.20
Sokaraja|179|-7.46,109.29
Camaquã|217|-30.85,-51.81
Smila|949|49.23,31.88
Wuxi|92|26.58,111.86
Folkestone|30|51.08,1.17
Qipan|28|34.24,118.22
Plauen|530|50.50,12.14
Napier|1698|-39.49,176.91
Hod HaSharon|947|32.16,34.89
San Antonio del Táchira|894|7.81,-72.44
Rishīkesh|571|30.11,78.29
Kungur|326|57.41,56.97
Kituku|1297|-7.58,30.21
Castelldefels|182|41.28,1.97
Goyerkāta|65|26.70,89.03
Klintsy|671|52.76,32.24
Tōgane|327|35.55,140.37
Tangxiang|1|29.70,105.72
Neryungri|1041|56.66,124.72
Huinan|50|42.62,126.26
Bayonne|914|40.67,-74.11
Hounslow|30|51.47,-0.36
Besbes|1890|36.70,7.85
Eagan|697|44.80,-93.17
Beimeng|27|36.60,119.50
Leninogorsk|261|54.60,52.45
Cataguases|110|-21.39,-42.70
Bergen op Zoom|1038|51.49,4.29
Delray Beach|322|26.46,-80.07
Algueirão|579|38.80,-9.34
Loures|579|38.83,-9.17
Rajin|1891|42.26,130.28
Granby|173|45.40,-72.73
Marondera|1655|-18.19,31.55
Gama|468|-8.57,13.48
Luoyang|66|24.96,118.68
Mandamarri|42|18.97,79.47
Jesus Maria|1214|-12.07,-77.04
Muling|22|44.92,130.52
Viladecans|182|41.31,2.01
Castellammare di Stabia|349|40.70,14.49
Cheria|1182|35.27,7.75
Kasungu|294|-13.03,33.48
Qionghu|92|28.84,112.36
I‘zāz|145|36.59,37.05
Thái Hòa|398|18.92,104.97
Camucuio|989|-14.11,13.24
Gamping Lor|744|-7.80,110.33
Nikki|983|9.94,3.21
Tanjong Malim|410|3.68,101.52
Oued Lill|1743|36.83,10.04
Beruniy|816|41.69,60.75
Huanan|22|46.24,130.55
Tissemsilt|1892|35.61,1.81
Wamena|1893|-4.10,138.95
Gukovo|290|48.05,39.93
Sagunto|382|39.68,-0.27
Morón|1381|22.11,-78.63
Puliyankudi|64|9.17,77.40
Zamość|809|50.72,23.25
Xiaolingwei|28|32.03,118.85
Ambilobe|1411|-13.20,49.05
Johnson City|441|36.31,-82.35
Kitamoto|243|36.03,139.54
Gwa|1228|17.59,94.58
Ţurayf|1355|31.67,38.66
Calapan|1082|13.41,121.18
Johor Jaya|367|1.54,103.81
Kherson|1894|46.64,32.61
Ganshui|1|28.74,106.71
Dale City|644|38.64,-77.31
Namyang-nodongjagu|830|42.95,129.86
Silvan|166|38.14,41.01
Salgueiro|187|-8.07,-39.12
Lesosibirsk|299|58.24,92.48
Cedar Park|131|30.51,-97.82
Jablah|433|35.36,35.93
Niitsu-honchō|393|37.80,139.12
Lahat|170|-3.79,103.54
Tanabe|222|34.82,135.77
Rotorua|1296|-38.14,176.25
Duramē|1199|7.23,37.88
Yaoji|28|34.07,117.82
Qiantang|1|30.18,106.32
Vilanova i la Geltrú|182|41.22,1.73
Mengyin|27|35.71,117.93
Palín|1318|14.40,-90.70
Lichtenburg|746|-26.15,26.16
Tatabánya|1895|47.59,18.38
Jietou|48|25.43,98.65
Saint Cloud|697|45.56,-94.16
Ellicott City|517|39.27,-76.80
Xiangcheng|44|33.85,113.49
Palāsa|177|18.77,84.41
Bayiji|28|34.27,117.68
Finchley|30|51.60,-0.20
Laguna Niguel|79|33.52,-117.71
Polewali|1810|-3.43,119.34
Chegutu|1529|-18.13,30.14
Myŏngch’ŏn|830|41.07,129.43
Saint Charles|616|38.78,-90.48
União dos Palmares|311|-9.16,-36.03
Harlingen|131|26.19,-97.70
Shangkou|27|36.97,118.88
Polevskoy|216|56.44,60.19
Pavia|235|45.19,9.16
Ligezhuang|27|36.36,120.14
Mitoyo|689|34.21,133.67
Gohāna|232|29.14,76.70
Pulivendla|177|14.42,78.23
Từ Sơn|648|21.10,105.97
Wrexham|752|53.05,-2.99
Quwaysinā|954|30.56,31.16
Chengalpattu|64|12.69,79.98
Dashitou|50|43.31,128.51
Rovaniemi|1896|66.50,25.69
San Ildefonso|607|15.08,120.94
San Miguel|607|15.14,120.98
Huanghua|27|35.89,119.46
Kędzierzyn-Koźle|1458|50.35,18.23
Ipixuna do Pará|215|-2.56,-47.49
Tulcea|1897|45.18,28.81
Qingyang|27|37.50,121.26
Wadgaon Kolhati|13|19.84,75.24
Babu|47|24.42,111.52
Souq Sebt Oulad Nemma|1114|32.30,-6.70
Barreirinhas|343|-2.76,-42.83
Chivilcoy|514|-34.90,-60.02
Lādnūn|94|27.65,74.40
Ioánnina|1898|39.66,20.85
Tupã|14|-21.93,-50.51
Wufeng|35|24.06,120.70
Fleetwood|459|49.17,-122.80
Bom Jesus da Lapa|111|-13.26,-43.42
Nūrābād|824|34.07,47.97
Coroatá|343|-4.13,-44.12
Korba|1585|36.58,10.86
Basirpur|11|30.58,73.84
Yebaishou|29|41.40,119.64
Huaiyuan Chengguanzhen|25|32.96,117.17
San Clemente|79|33.43,-117.61
West Lynchburg|644|37.40,-79.18
Iganga|1563|0.61,33.47
Middletown|914|40.39,-74.12
Burām|529|10.86,25.16
Dār Kulayb|1539|26.07,50.50
Afgooye|1053|2.14,45.12
Torremolinos|444|36.62,-4.50
Sattahip|1098|12.67,100.90
Sokhumi|1899|43.01,40.99
Supaul|183|26.12,86.60
Ellesmere Port Town|30|53.28,-2.90
Narok|1900|-1.08,35.87
Fīrūzābād|260|28.84,52.57
Framingham Center|466|42.30,-71.44
Dancheng|44|33.64,115.18
Itapoã|137|-15.75,-47.77
Colmar|930|48.08,7.36
Ārān Bīdgol|204|34.06,51.48
Głogów|449|51.66,16.08
Tendō|1006|38.35,140.37
Torquay|30|50.46,-3.53
Bāqershahr|41|35.53,51.40
Bianzhuang|27|34.85,118.04
Aïn M’Lila|1536|36.04,6.57
Meleuz|293|52.96,55.93
Ban Khoan|1901|20.35,100.09
Tultepec|189|19.68,-99.13
Suyangshan|28|34.39,117.76
Kumertau|293|52.76,55.79
Gangārāmpur|65|25.40,88.53
Ramanathapuram|64|9.37,78.83
Herten|317|51.60,7.14
Jagraon|191|30.79,75.47
Schenectady|31|42.81,-73.94
Perai|1065|5.38,100.38
Urgut Shahri|510|39.42,67.26
Sinnar|13|19.85,74.00
Hepingjie|50|42.06,126.92
Salamá|1902|15.10,-90.32
Kopargaon|13|19.88,74.48
Skhirate|186|33.85,-7.03
Nioko I|121|12.40,-1.44
Tulungagung|95|-8.07,111.90
Liuxin|28|34.37,117.11
Capelle aan den IJssel|364|51.93,4.58
Gushikawa|852|26.36,127.87
Caoqiao|28|34.34,118.11
Manhiça|277|-25.40,32.81
Alīpur Duār|65|26.48,89.52
Belize City|1903|17.50,-88.20
Lala Musa|11|32.70,73.96
Slavyansk-na-Kubani|357|45.25,38.12
Longshan|48|24.60,98.70
Irpin|1130|50.52,30.24
Januária|110|-15.48,-44.37
Fengrun|49|39.83,118.14
Cheyenne|1904|41.14,-104.82
Lalmonirhat|312|25.92,89.45
Aquiraz|122|-3.90,-38.39
Tandur|42|17.25,77.58
Ambarawa|179|-7.26,110.40
Ouezzane|309|34.80,-5.58
Kalush|1032|49.02,24.37
Villasis|1261|15.90,120.59
Estância|455|-11.27,-37.44
Broomfield|425|39.92,-105.09
Ames|1115|42.03,-93.62
Shawnee|719|39.04,-94.72
Mecheria|1905|33.54,-0.28
Maués|135|-3.38,-57.72
Kunyang|16|27.67,120.57
Bezerros|187|-8.23,-35.80
Bāzārak|1906|35.31,69.52
Ganda|541|-13.02,14.64
Patuakhali|1152|22.37,90.35
Cricklewood|30|51.56,-0.22
King Faisal Military City|259|28.45,45.97
Itauguá|1060|-25.39,-57.35
Pampatar|1104|11.00,-63.79
Conway|1148|35.09,-92.44
Embu|1907|-0.54,37.46
Sumusţā al Waqf|936|28.92,30.85
Tianzhuang|27|36.80,119.74
Villa del Rosario|401|7.83,-72.47
East Orange|914|40.77,-74.20
Khulm|569|36.70,67.70
Gitega|1908|-3.43,29.92
Sodegaura|327|35.41,140.02
Bodītī|1142|6.97,37.87
Busia|1563|0.47,34.09
Oas|1203|13.26,123.50
Kolonnawa|473|6.93,79.88
Azul|514|-36.78,-59.86
Loughborough|30|52.77,-1.20
Herford|317|52.11,8.67
Lingao|97|19.91,109.69
Hita|614|33.32,130.94
Igarapé Miri|215|-1.98,-48.96
Tongaat|87|-29.57,31.12
Skokie|113|42.03,-87.73
Shikang|47|21.77,109.32
Massa|756|44.04,10.14
Grevenbroich|317|51.09,6.58
Čair|618|42.02,21.44
Tecate|160|32.57,-116.63
Dishnā|630|26.12,32.47
Rechytsa|591|52.36,30.39
Khatauli|102|29.28,77.73
Weimar|1099|50.98,11.33
Bertioga|14|-23.85,-46.14
Habirbāri|1070|24.32,90.40
Hwawŏn|125|35.80,128.50
Fenggang|127|27.55,116.21
Vīrarāghavapuram|64|13.07,80.11
Ahlat|1819|38.75,42.48
Asahi|327|35.72,140.65
West Bloomfield Township|475|42.57,-83.38
Tamarac|322|26.21,-80.25
Yendi|629|9.44,-0.01
Siuri|65|23.91,87.53
Rāipur|77|23.04,90.77
Itaberaba|111|-12.53,-40.31
Meulaboh|953|4.14,96.13
Dondo|1294|-9.68,14.43
Malanville|1909|11.87,3.38
Usta Muhammad|201|28.18,68.04
Youngstown|346|41.10,-80.65
Taunton|30|51.01,-3.10
Tomigusuku|852|26.19,127.68
Talavera|607|15.59,120.92
Chacao|757|10.50,-66.85
Guasdualito|1056|7.24,-70.73
Crotone|1221|39.08,17.13
Lodi|79|38.13,-121.27
La Línea de la Concepción|444|36.17,-5.35
Picheng|28|34.47,117.97
Greenville|1379|34.85,-82.39
Renzhao|27|36.64,120.20
Kotikawatta|473|6.93,79.91
Haskovo|1910|41.93,25.56
Puerto Madryn|1390|-42.77,-65.04
Fujioka|749|36.25,139.07
Muncar|95|-8.43,114.33
Bīna|148|24.17,78.19
Koboko|1237|3.41,30.96
Pālitāna|45|21.53,71.82
Taman Senawang Indah|750|2.69,101.99
Changli|49|39.71,119.16
Yanagawa|194|33.17,130.40
Afragola|349|40.92,14.31
Preaek Prasab|1911|12.35,106.04
Itamaraju|111|-17.04,-39.53
Afula|1783|32.61,35.29
Akşehir|228|38.36,31.42
Sahuayo de Morelos|416|20.06,-102.72
Celina|131|33.32,-96.78
Chaumu|94|27.17,75.72
Bandar Seri Begawan|1912|4.89,114.94
Kaihua|48|23.37,104.28
Yunmeng Chengguanzhen|10|31.06,113.77
Tikhoretsk|357|45.85,40.12
Gelang Patah|367|1.45,103.59
Bantul|744|-7.89,110.33
Waterlooville|30|50.88,-1.03
Yangzhou|12|33.22,107.54
Sandefjord|1913|59.13,10.22
Imaichi|577|36.72,139.68
Rossosh’|306|51.12,38.51
Montenegro|217|-29.69,-51.46
Maison Blanche|141|48.83,2.35
Gimbi|638|9.17,35.83
Sheptytskyi|325|50.39,24.24
Tamana|420|32.95,130.57
Enrique B. Magalona|620|10.88,122.98
Kaposvár|1914|46.37,17.80
Mansfield|131|32.56,-97.14
Hālol|45|22.50,73.47
T’aet’an-ŭp|1083|38.09,125.30
Taloqan|1915|36.74,69.53
Ongjin|1083|37.93,125.36
Punta Alta|514|-38.88,-62.08
Kodār|42|17.00,79.97
Tuapse|357|44.10,39.08
Alba Iulia|1916|46.07,23.58
Kerpen|317|50.87,6.70
Skanes|1658|35.77,10.79
Santa Cruz|79|36.97,-122.03
Pico Rivera|79|33.98,-118.10
Bāngarda Chhota|148|22.74,75.81
Tshela|674|-5.00,12.95
Madera|79|36.96,-120.06
Vacaria|217|-28.51,-50.93
Qinggang|22|46.70,126.09
Uga|202|5.94,7.08
Fria|1356|10.37,-13.58
Tādepalle|177|16.48,80.60
Koulikoro|1439|12.86,-7.56
Tirupattur|64|12.49,78.57
Janesville|534|42.68,-89.02
Surubim|187|-7.83,-35.75
Ali Mendjeli|652|36.25,6.57
Boryspil|1130|50.35,30.95
West Des Moines|1115|41.58,-93.71
Villa Elisa|1060|-25.37,-57.59
Aleksandrov|770|56.40,38.71
Narutochō-mitsuishi|955|34.20,134.61
Santiago|669|-13.53,-71.98
Sibi|201|29.54,67.88
Molina de Segura|621|38.05,-1.21
Ihnāsīyah|936|29.09,31.02
Mutengene|1072|4.09,9.31
Chinnachowk|177|14.48,78.84
Bishnupur|65|23.07,87.32
Paterna|382|39.50,-0.44
Āmūr|42|18.79,78.28
Palaió Fáliro|457|37.93,23.70
Wik’ro|637|13.80,39.60
Polomolok|291|6.22,125.06
Ensenada|514|-34.86,-57.91
Baheri|102|28.77,79.50
Nawalgarh|94|27.85,75.27
Paranoá|137|-15.78,-47.78
Montebello|79|34.01,-118.11
Ānaiyūr|64|9.96,78.11
Camocim|122|-2.90,-40.84
Kunnamkulam|369|10.65,76.07
Tulangan Utara|95|-7.47,112.65
Bognor Regis|30|50.78,-0.68
Ambanja|1411|-13.67,48.45
Colón|1361|22.72,-80.90
Rāghogarh|148|24.44,77.20
San Antonio de Los Altos|757|10.39,-66.95
Tohāna|232|29.71,75.90
Kangar|1917|6.44,100.20
Valence|572|44.93,4.91
Newtownabbey|788|54.66,-5.91
Cosenza|1221|39.30,16.25
Quimper|1061|48.00,-4.10
Pateros|93|14.54,121.07
San Pedro de Copán|1918|14.62,-88.87
Thành Phố Uông Bí|948|21.03,106.77
Dengbu|127|28.21,116.82
Pindi Gheb|11|33.24,72.26
Piripiri|363|-4.27,-41.78
Machakos|1222|-1.52,37.27
Kulai|367|1.66,103.60
Fulda|469|50.55,9.68
Yangcun|9|39.36,117.06
Zhicheng|16|31.01,119.91
Shendi|1556|16.69,33.43
Magong|35|23.57,119.59
Mpika|1670|-11.83,31.45
Boké|1356|10.93,-14.29
Georgetown|131|30.63,-97.68
Mangai|586|-4.02,19.53
As Safīrah|145|36.08,37.37
Lulou|28|34.72,116.77
‘Alemaya|638|9.39,42.01
Bongor|1919|10.28,15.37
Kanchanaburi|1767|14.00,99.55
Jatani|267|20.16,85.71
Chokwé|1329|-24.53,32.98
Alpharetta|584|34.08,-84.29
Fujiidera|107|34.57,135.60
Arni|64|12.67,79.29
Genk|563|50.97,5.50
Shimodate|946|36.30,139.98
Yambol|1920|42.48,26.50
Chik Ballāpur|33|13.44,77.73
Kilju|830|40.96,129.33
Lorain|346|41.45,-82.18
Baihecun|47|22.11,107.24
Dédougou|1921|12.46,-3.46
Bowling Green|490|36.99,-86.44
Nong Khai|1922|17.88,102.74
Guanyin|2|29.10,104.39
Dundalk|517|39.25,-76.52
Capão da Canoa|217|-29.75,-50.01
New Halfa|709|15.33,35.60
Dormagen|317|51.10,6.83
Zarechnyy|568|53.20,45.19
Užice|253|43.86,19.85
Buckley|752|53.17,-3.08
Mabai|48|23.01,104.45
Benevides|215|-1.36,-48.24
Leszno|559|51.84,16.57
Bergheim|317|50.96,6.64
Nago|852|26.62,127.99
El Mgarsa|1693|33.82,10.99
Ganta|1923|7.24,-8.98
Jelutong|1065|5.39,100.32
Samut Sakhon|1828|13.55,100.27
Eden Prairie|697|44.85,-93.47
Jitra|552|6.27,100.42
Slatina|1924|44.43,24.37
North Bergen|914|40.80,-74.01
Zayed City|169|23.65,53.71
Most|1681|50.50,13.64
Korydallós|457|37.98,23.65
Great Yarmouth|30|52.61,1.73
Buin|60|-33.73,-70.74
El Prat de Llobregat|182|41.33,2.09
Nanlong|2|31.35,106.06
Mitcham|30|51.40,-0.17
Dhubri|334|26.02,89.99
Florence-Graham|79|33.97,-118.24
Youxi|1|29.21,106.14
Waltham|466|42.38,-71.24
Borsad|45|22.41,72.90
Feltham|30|51.45,-0.41
Siddharthanagar|1179|27.50,83.45
Garbsen|580|52.42,9.60
Zagné|1025|6.21,-7.48
Pavlovo|257|55.97,43.09
Margate|30|51.38,1.39
Githunguri|600|-1.06,36.78
Githunguri|1222|-1.30,36.99
Kenge|674|-5.77,13.66
Mercedes|514|-34.65,-59.43
West Hartford|1357|41.76,-72.74
Kelaa Kebira|1087|35.87,10.54
Mila|1925|36.45,6.26
Padre Hurtado|60|-33.57,-70.81
Cajazeiras|383|-6.89,-38.56
Buduburam|1119|5.52,-0.48
Gorno-Altaysk|1926|51.96,85.92
Changcheng|27|36.09,119.45
Shanwang|27|36.55,118.71
Lugano|1927|46.01,8.96
Gadwāl|42|16.24,77.80
Kuşadası|1289|37.86,27.26
Tetovo|1928|42.01,20.97
Żory|901|50.05,18.70
Godean|744|-7.77,110.29
Rogers|1148|36.33,-94.12
Medicine Hat|245|50.04,-110.68
Lushnjë|1929|40.94,19.70
Qurayyāt|394|23.26,58.92
Fredericton|1709|45.95,-66.67
Acaraú|122|-2.89,-40.12
Pidugurālla|177|16.48,79.89
Melipilla|60|-33.69,-71.22
Novaya Balakhna|257|56.49,43.60
Limón|1930|9.99,-83.04
Collado-Villalba|89|40.64,-4.00
Botou|49|38.07,116.57
Orion|607|14.62,120.58
Uiwang|265|37.37,126.95
Vaslui|1871|46.63,27.73
Carol City|322|25.94,-80.25
Pubal|265|37.29,127.51
Agnibilékrou|1433|7.13,-3.20
Liuku|48|25.85,98.86
Los Andes|811|-32.83,-70.60
Florida|789|21.53,-78.23
Kélibia|1585|36.85,11.09
Baoqing|22|46.32,132.19
Urla|100|38.32,26.76
Horad Zhodzina|1420|54.10,28.33
Nkwerre|551|5.76,7.10
Mong Kok|1931|22.32,114.17
Al Bājūr|954|30.43,31.04
Shizhai|28|34.81,116.64
Halton Hills|103|43.64,-79.93
Portel|215|-1.94,-50.82
Encinitas|79|33.04,-117.29
Sheikhpura|183|25.14,85.84
Jinggou|27|36.28,119.55
Māhdāsht|41|35.73,50.81
Auchi|172|7.07,6.26
Bełchatów|478|51.37,19.36
Graaff Reinet|305|-32.25,24.53
Campo Bom|217|-29.68,-51.05
Sirsi|33|14.62,74.84
Nipāni|13|16.40,74.38
Sorgun|1700|39.81,35.19
Fanlou|28|34.48,116.85
Nasugbu|345|14.07,120.63
Kannur|369|11.87,75.36
Tagajō-shi|298|38.30,141.00
Butare|1703|-2.60,29.74
Trnava|1932|48.38,17.59
Randers|909|56.46,10.04
Moknine|1658|35.63,10.90
Qingshuping|92|27.38,112.02
Caltanissetta|471|37.49,14.06
Ashford|30|51.15,0.87
Haverhill|466|42.78,-71.08
Changle|47|21.83,109.42
Sumbawa Besar|654|-8.49,117.42
Gus’-Khrustal’nyy|770|55.61,40.65
Pesqueira|187|-8.36,-36.70
Bāri|94|26.65,77.62
Jupiter|322|26.93,-80.09
Nokha|94|27.56,73.47
Santa Lucía|1438|-31.54,-68.50
Dovzhansk|716|48.08,39.65
Puerto Peñasco|388|31.32,-113.54
Buynaksk|508|42.82,47.13
Tiquipaya|377|-17.34,-66.22
Semporna|593|4.48,118.61
Mustafakemalpaşa|91|40.04,28.41
Çubuk|84|40.24,33.03
Krasnoturinsk|216|59.77,60.21
Council Bluffs|1115|41.26,-95.86
Qiryat Ata|908|32.81,35.11
Phitsanulok|1933|16.82,100.26
Belebey|293|54.11,54.12
Pedro Leopoldo|110|-19.62,-44.04
Nyunzu|1297|-5.96,28.02
Wellington|322|26.66,-80.24
Sale|30|53.43,-2.32
Vinukonda|177|16.05,79.74
Tonypandy|752|51.62,-3.46
Miaojie|48|25.31,100.28
Kaitong|50|44.81,123.08
West Coon Rapids|697|45.16,-93.35
Colón|894|8.03,-72.26
Zhangjiachuan|72|34.99,106.21
Drancy|141|48.93,2.45
Pingnan|47|23.54,110.39
Acton|30|51.51,-0.28
Phalia|11|32.43,73.58
Kosong|814|38.38,128.47
Ntoum|373|0.39,9.76
Shiroi|327|35.80,140.07
North Miami|322|25.89,-80.19
Pervomaysk|624|48.04,30.85
Noisy-le-Grand|141|48.85,2.56
Fochville|746|-26.49,27.49
Renukūt|102|24.22,83.04
Mohammadia|1573|35.59,0.07
Hamilton|346|39.40,-84.56
Dêqên|365|29.96,90.72
Villeneuve-d'Ascq|1029|50.62,3.17
Songyang|44|34.46,113.03
Grao de Murviedro|382|39.64,-0.24
Yucheng|27|34.93,116.47
Benslimane|82|33.62,-7.12
North Port|322|27.04,-82.24
Marechal Deodoro|311|-9.71,-35.90
La Seyne-sur-Mer|362|43.10,5.88
Dom Eliseu|215|-4.29,-47.51
Shuikou|4|23.98,115.90
Tulare|79|36.21,-119.35
Ras Tanura|259|26.71,50.07
Kogon|919|39.73,64.55
Carazinho|217|-28.28,-52.79
Nagari|177|13.32,79.59
Abepura|698|-2.60,140.63
Sopron|1446|47.69,16.59
Rzhev|684|56.26,34.33
Coon Rapids|697|45.12,-93.29
Berat|1934|40.71,19.95
Chistopol’|261|55.37,50.64
Asaka|414|40.64,72.24
Levallois-Perret|141|48.89,2.29
Escada|187|-8.36,-35.22
Huaral|1214|-11.49,-77.21
Inhulets|329|47.73,33.25
Boituva|14|-23.28,-47.67
Viareggio|756|43.87,10.25
Nioki|1864|-2.72,17.69
Chidambaram|64|11.40,79.69
Tanba|209|35.16,135.04
Tinongan|620|10.21,123.04
Millcreek|1107|40.69,-111.88
Shuangyang|50|43.52,125.66
Nianzishan|22|47.51,122.89
La Habra|79|33.93,-117.95
Blaine|697|45.16,-93.23
Dabwāli|232|29.95,74.74
Sibsāgar|334|26.98,94.64
Narwāna|232|29.60,76.12
Yangambi|195|0.77,24.44
Tikhvin|1689|59.64,33.53
Sagua la Grande|1002|22.81,-80.07
Auburn|1110|32.61,-85.48
Minglanilla|333|10.24,123.80
Okha|45|22.47,69.07
Kiffa|1935|16.62,-11.40
Lār|260|27.68,54.34
Floriano|363|-6.77,-43.02
Sanghar|17|26.05,68.95
Korogwe|725|-5.15,38.48
Nova Odessa|14|-22.78,-47.30
Łomża|884|53.18,22.06
Bin Xian|22|45.74,127.46
Kempas|367|1.55,103.70
Meshkīn Dasht|41|35.75,50.94
Mīzan Teferī|1887|7.00,35.59
Nani Daman|1629|20.41,72.83
Seremban 2|750|2.69,101.91
Smederevo|253|44.66,20.93
gorod Solnetchnogorsk|1027|56.19,36.98
Irun|790|43.34,-1.79
Lake Elsinore|79|33.67,-117.33
Zhaobaoshan|16|29.97,121.69
Hushitai|29|41.94,123.50
Petrodvorets|55|59.90,29.80
Kuchāman|94|27.15,74.86
Miyoshi|129|35.09,137.09
Nīmbāhera|94|24.62,74.68
Labinsk|357|44.64,40.74
Tenkodogo|1640|11.78,-0.37
Zhangji|28|34.14,117.38
Marseille 14|362|43.34,5.38
Maputsoe|1936|-28.89,27.90
Asker|1690|59.83,10.44
Huoqiu Chengguanzhen|25|32.35,116.29
Mudu|28|31.26,120.52
Zalaegerszeg|1937|46.84,16.84
Fengyi|48|25.58,100.31
Nandu|47|22.85,110.82
Pisco|913|-13.71,-76.21
Siddhapur|45|23.92,72.37
Bāmyān|1938|34.82,67.83
Longfeng|10|30.39,109.51
Taoluo|27|35.27,119.37
Bassar|1591|9.25,0.78
Moca|1939|19.39,-70.52
Zamora|876|41.51,-5.74
Iskitim|192|54.64,83.30
Svetlogorsk|591|52.63,29.74
São Miguel dos Campos|311|-9.78,-36.09
Diphu|334|25.84,93.43
Attur|64|11.59,78.60
Darāw|701|24.41,32.92
Beni Enzar|556|35.26,-2.93
Revda|216|56.80,59.94
Long Mỹ|212|9.68,105.57
Kōshi|420|32.89,130.78
Lobnya|1027|56.03,37.47
Yingshang Chengguanzhen|25|32.63,116.27
San Andrés Tuxtla|670|18.45,-95.21
Carmichael|79|38.62,-121.33
Songkhla|1193|7.20,100.60
Kokstad|87|-30.55,29.42
Kampong Cham|1940|11.99,105.46
Scarborough|30|54.28,-0.40
Rāyadrug|177|14.70,76.85
Xiangzhou|27|36.16,119.42
Yamato-Takada|755|34.52,135.75
Morada Nova|122|-5.11,-38.37
Rāth|102|25.59,79.57
Ngozi|1941|-2.91,29.83
Al Shamkhah City|169|24.39,54.71
Lakshmīpur|77|22.94,90.83
Yangiyŭl|1194|41.11,69.05
Yongning|47|22.76,108.48
Wesel|317|51.67,6.62
Penápolis|14|-21.42,-50.08
Vyksa|257|55.32,42.17
Cortazar|197|20.48,-100.96
Tríkala|1360|39.55,21.77
Kolea|1942|36.64,2.77
Chambéry|572|45.57,5.92
Kolding|1224|55.49,9.47
Extremoz|358|-5.71,-35.31
Xinye|44|32.53,112.37
Cheruvannur|369|11.19,75.83
Ad Dir‘īyah|74|24.75,46.54
Dmitrov|1027|56.34,37.52
Ueno-ebisumachi|869|34.76,136.13
Sibay|293|52.72,58.67
Faqirwali|11|29.47,73.03
Lishu|50|43.31,124.33
Oroqen Zizhiqi|85|50.57,123.72
Béja|1943|36.73,9.18
Taylor|475|42.24,-83.27
La Fría|894|8.22,-72.25
Alcoy|382|38.71,-0.47
Cayenne|1944|4.94,-52.33
Hasuda|243|35.97,139.65
Gaya|1765|11.88,3.45
Xianju|16|28.85,120.73
Aş Şaff|71|29.56,31.28
Malaybalay|419|8.16,125.13
Mora|857|11.05,14.14
Porirua|740|-41.13,174.85
Vriddhāchalam|64|11.52,79.32
Korosten|971|50.95,28.64
Karlstad|1945|59.38,13.50
Nieuwegein|743|52.03,5.08
Burnsville|697|44.77,-93.28
Tamba|209|35.17,135.03
Bārh|183|25.48,85.71
Jianguang|127|28.19,115.78
Monterey Park|79|34.06,-118.12
Widnes|30|53.36,-2.73
Djibo|1946|14.10,-1.63
Euclides da Cunha|111|-10.51,-39.02
Issy-les-Moulineaux|141|48.82,2.28
Dongning|22|44.08,131.12
Aketi|1757|2.74,23.78
Dashi|1|30.09,106.22
Viçosa do Ceará|122|-3.56,-41.09
Stryi|325|49.26,23.85
Kempten (Allgäu)|213|47.73,10.31
Mdiq|309|35.68,-5.33
Abū Ḩummuş|846|31.09,30.31
Castro Valley|79|37.69,-122.09
Mariana|110|-20.38,-43.42
Shāhāda|13|21.55,74.47
Tunasan|345|14.38,121.05
Sig|1573|35.53,-0.19
San Salvador Tizatlalli|189|19.26,-99.59
Arrecife|739|28.96,-13.55
Savona|519|44.31,8.48
Mushie|1864|-3.02,16.92
Irvington|914|40.73,-74.23
Sindelfingen|497|48.70,9.02
Výronas|457|37.96,23.75
Mojo|638|8.59,39.12
Neuilly-sur-Seine|141|48.88,2.27
Tianchang|49|38.00,114.02
Mizusawa|892|39.13,141.13
Dabra|148|25.89,78.33
Veenendaal|743|52.03,5.56
Mateare|330|12.24,-86.43
La Chorrera|1786|8.88,-79.78
Kuroiso|577|36.97,140.05
Barbalha|122|-7.31,-39.30
Schwäbisch Gmünd|497|48.80,9.80
Rocklin|79|38.79,-121.24
Slawi|179|-6.98,109.14
Gaalkacyo|1947|6.77,47.43
Apatity|804|67.58,33.41
Chichibu|243|35.99,139.08
Kesennuma|298|38.90,141.58
Caicó|358|-6.46,-37.10
Runcorn|30|53.34,-2.73
Barra do Garças|495|-15.89,-52.26
Udumalaippettai|64|10.59,77.25
Dembī Dolo|638|8.53,34.80
Utica|31|43.10,-75.23
Gubat|1203|12.92,124.12
Dar Naim|1948|18.11,-15.93
Xifeng|29|42.74,124.72
Datong|25|32.62,117.06
Punta de Mata|474|9.69,-63.61
Horsens|909|55.86,9.85
Banfield|514|-34.75,-58.39
Malden|466|42.43,-71.07
Biga|1372|40.23,27.24
Hashimoto|745|34.32,135.62
National City|79|32.68,-117.10
Novoaltaysk|485|53.41,83.94
Pecangaan|179|-6.70,110.71
Bury|30|53.60,-2.30
Dewsbury|30|53.69,-1.63
Valjevo|253|44.28,19.90
Nanhu|27|35.49,119.35
Yicheng|10|31.70,112.26
Svobodnyy|1071|51.37,128.14
Bangor|788|54.66,-5.67
Ban Tha Kham|58|13.64,100.44
Itoman|852|26.13,127.67
Felege Neway|1142|6.30,36.88
Villa Poeta José Gálvez Barrenechea|1214|-12.21,-76.91
Sal’sk|290|46.47,41.54
Stupino|1027|54.90,38.07
Nekā|985|36.65,53.30
Parit|410|4.48,100.92
Kampong Sidam|552|5.53,100.57
Granollers|182|41.61,2.29
Fano|1688|43.84,13.02
Chinch'ŏn|368|36.86,127.44
Tiptūr|33|13.26,76.48
Sahaswān|102|28.07,78.75
Wanparti|42|16.37,78.07
Zeist|743|52.09,5.23
Sidi Bennour|82|32.65,-8.43
Anuradhapura|1949|8.31,80.41
Tarnowskie Góry|901|50.45,18.86
Xiema|1|29.77,106.37
Buluan|252|6.72,124.80
Grosseto|756|42.76,11.11
Kırıkhan|714|36.50,36.36
Soroti|1563|1.71,33.61
Yanliang|12|34.66,109.23
Tahe|22|52.32,124.70
Springfield|467|44.05,-123.02
Mbinga|904|-10.93,35.02
Bethesda|517|38.98,-77.10
San Miguel|1013|-15.48,-70.12
Uyovu|848|-3.28,31.53
Norfolk County|103|42.83,-80.38
Sirhind|191|30.64,76.38
Dayr Mawās|911|27.64,30.85
Jōsō|946|36.04,139.96
Erdaojiang|50|41.78,126.03
Aisai|129|35.16,136.73
Terre Haute|360|39.47,-87.41
Bārdoli|45|21.12,73.11
Kolomyya|1032|48.52,25.04
Tartagal|573|-22.52,-63.81
Vineland|914|39.49,-75.03
Prokhladnyy|1028|43.76,44.03
Fort Portal|1090|0.66,30.27
Tianpeng|2|30.99,103.94
Troyes|930|48.30,4.09
Kertosono|95|-7.58,112.10
Stodůlky|282|50.05,14.32
Monte Mor|14|-22.95,-47.32
Sarandí|514|-34.68,-58.35
Xixiang|44|35.16,112.86
Beckenham|30|51.41,-0.03
Yazman|11|29.12,71.74
Seraing|1160|50.58,5.50
San Marcos|924|8.66,-75.13
Chicacao|1784|14.54,-91.33
El Wak|1543|2.81,40.93
Gilgil|526|-0.50,36.32
Upper Gilgil|1950|-0.21,36.27
Shuya|704|56.85,41.39
Shchëkino|609|54.01,37.51
Ban Lam Luk Ka|1517|13.98,100.78
Towada|882|40.62,141.21
San Marcos|131|29.88,-97.94
Mokameh|183|25.40,85.92
Yaowan|28|34.18,118.07
Brentwood|31|40.78,-73.25
Farnborough|30|51.29,-0.76
Bor|257|56.36,44.07
Givatayim|665|32.07,34.81
Arāmbāgh|65|22.88,87.78
Lakeville|697|44.65,-93.24
Mujiayingzi|85|42.12,118.78
West Allis|534|43.02,-88.01
Yame|194|33.23,130.65
Poonamalle|64|13.05,80.11
Tynemouth|30|55.02,-1.43
Akim Oda|1339|5.93,-0.99
Dubna|1027|56.74,37.19
Ibitinga|14|-21.76,-48.83
Redmond|399|47.67,-122.12
Motril|444|36.75,-3.52
Kinokawa|745|34.27,135.41
Keonjhargarh|267|21.63,85.60
Tacuarembó|1951|-31.72,-55.98
Dingjia|1|29.41,106.14
Mene Grande|174|9.85,-70.93
Lokoja|611|7.80,6.74
Cupertino|79|37.32,-122.03
Bhadravati|13|20.10,79.11
Ualog|620|10.57,123.39
Langzhong|2|31.55,105.99
Ciudad Hidalgo|416|19.69,-100.56
Taylorsville|1107|40.67,-111.94
Takaishi|107|34.52,135.43
Liancheng|66|25.72,116.75
Jiangbei|1|29.73,106.64
Moramanga|1952|-18.95,48.23
Bristol|1357|41.67,-72.95
Moore|446|35.34,-97.49
Gardena|79|33.89,-118.31
Longgang|27|37.65,120.33
Novo Repartimento|215|-4.33,-49.80
Petaluma|79|38.23,-122.64
Fethiye|1664|36.64,29.13
Bensalem|198|40.10,-74.95
District of Taher|1432|36.77,5.90
Zacapa|1953|14.97,-89.53
Hereford|30|52.06,-2.71
Matera|1954|40.67,16.60
Midelt|1114|32.69,-4.75
Grand Junction|425|39.06,-108.55
Taitou|27|37.03,118.63
Świdnica|449|50.84,16.49
Cruz das Almas|111|-12.67,-39.10
Olbia|1352|40.92,9.50
Mangochi|353|-14.48,35.26
Gushu|25|31.56,118.48
Sanyōonoda|961|34.03,131.16
Panruti|64|11.78,79.55
Al Burj|1181|31.58,30.98
Fenshui|1|30.72,108.08
Mirassol|14|-20.82,-49.52
Casper|1904|42.87,-106.31
Monze|1235|-16.27,27.48
Setia Tropika|367|1.55,103.72
Shimotsuke|577|36.41,139.87
Wujing|27|36.45,118.40
Ilkal|33|15.96,76.11
Rowlett|131|32.90,-96.56
Vejle|1224|55.71,9.54
Chełm|809|51.14,23.47
Cogan|333|10.59,124.02
Kīratpur|102|29.51,78.21
Wucheng|25|29.60,118.17
Cristalina|208|-16.77,-47.62
Umm el Faḥm|908|32.52,35.15
Yuxia|12|34.06,108.63
Trinidad|1464|21.80,-79.98
Tahara|129|34.67,137.27
Runan|44|33.00,114.35
Parkent|1194|41.29,69.68
Vrindāvan|102|27.58,77.70
Douane|1585|36.45,10.76
Kodungallūr|369|10.23,76.20
Penedo|311|-10.29,-36.59
Bandar-e Kangān|1278|27.83,52.06
Vavuniya|1268|8.75,80.50
Ech Chettia|1234|36.20,1.26
Rosenheim|213|47.86,12.12
Nagakute|129|35.17,137.06
Nedumangād|369|8.60,77.00
Stroud|30|51.75,-2.20
Gucheng|27|36.95,118.76
Bambang|1274|16.39,121.11
Taozhuang|27|34.85,117.33
Tczew|605|54.09,18.78
Santo Amaro|111|-12.55,-38.71
Sandaohezi|75|44.33,85.62
Pokrovsk|354|48.28,37.18
Hpākān|1673|25.61,96.31
Ābyek|812|36.04,50.53
Sennan|107|34.35,135.27
Laascaanood|1955|8.48,47.36
Yongbei|48|26.65,100.78
Halesowen|30|52.45,-2.05
La Mesa|79|32.77,-117.02
Waterford|1076|52.26,-7.11
Pine Hills|322|28.56,-81.45
Martínez de la Torre|670|20.07,-97.06
Kuwait City|1956|29.37,47.97
Zushi|81|35.29,139.58
Pavlovskiy Posad|1027|55.78,38.65
Hyūga|710|32.42,131.64
Dazeshan|27|36.99,119.92
São Borja|217|-28.66,-56.00
Sarāvān|542|27.37,62.33
Villa Vicente Guerrero|1723|19.12,-98.17
Nzagi|1294|-8.39,15.30
Hurlingham|514|-34.59,-58.63
Zhujiajiao|0|31.11,121.06
Wuzhen|16|30.75,120.49
Santutxu|790|43.25,-2.92
Juan-les-Pins|362|43.57,7.11
Bangaon|183|25.87,86.51
Mbale|1957|0.08,34.72
Néma|1958|16.62,-7.26
Putra Heights|380|2.99,101.57
Ara Damansara|380|3.12,101.59
Bukit Indah|367|1.48,103.66
Faruka|11|31.89,72.41
Vinhomes Ocean Park|34|20.99,105.95
Meriden|1357|41.54,-72.81
Dại Mỗ|34|20.99,105.77
Narsimhapur|148|22.95,79.18
Tanay|345|14.50,121.28
Obando|607|14.71,120.94
Uki|420|32.62,130.66
Heroica Caborca|388|30.72,-112.16
Pontiac|475|42.64,-83.29
Temerluh|548|3.45,102.42
Hwasun|928|35.06,126.99
Ponnur|177|16.07,80.55
Acerra|349|40.94,14.37
Jiangkou|66|25.49,119.20
Maqin County|120|34.47,100.24
Limoeiro do Norte|122|-5.15,-38.10
Yamethin|270|20.43,96.14
Kathua|229|32.37,75.53
Port Orange|322|29.14,-81.00
Mérida|1345|38.92,-6.34
Boyolali|179|-7.53,110.60
Hamden|1357|41.40,-72.90
Antony|141|48.75,2.30
Jacundá|215|-4.45,-49.12
North Lakhimpur|334|27.24,94.10
Pucheng|66|27.92,118.53
Lakewood|399|47.17,-122.52
Brandenburg an der Havel|1212|52.42,12.55
Balagtas|607|14.82,120.87
Buyeo|461|36.27,126.91
Masaurhi Buzurg|183|25.35,85.03
Nerkunram|64|13.06,80.21
Kosai|396|34.70,137.52
Fountainebleau|322|25.77,-80.35
Piekary Śląskie|901|50.38,18.93
Itogon|938|16.36,120.68
Békéscsaba|1959|46.68,21.10
Rüsselsheim am Main|469|49.99,8.42
Zvishavane|1682|-20.33,30.07
Saint Clair Shores|475|42.50,-82.89
Agía Paraskeví|457|38.02,23.83
Metu|638|8.30,35.58
Prachantakham|1394|14.06,101.52
Springfield|346|39.92,-83.81
Shegaon|13|20.79,76.70
Pampán|1019|9.45,-70.48
Mandideep|148|23.08,77.53
Katiola|381|8.14,-5.10
Great Falls|1531|47.50,-111.30
Ksar el Boukhari|1365|35.89,2.75
São Miguel do Guamá|215|-1.63,-47.48
Date|769|37.82,140.50
Ekpoma|172|6.74,6.14
Pāchora|13|20.67,75.35
Nag Hammâdi|630|26.05,32.24
Baimajing|97|19.71,109.22
Tuanbao|10|30.34,109.13
San Cristobal|1852|22.72,-83.06
Den Helder|418|52.96,4.76
Chapel Hill|347|35.91,-79.06
Molfetta|854|41.20,16.60
Altamira|516|22.39,-97.94
Sengkang|220|-4.13,120.03
Gobichettipalayam|64|11.45,77.44
Gangoh|102|29.78,77.26
Mielec|1169|50.29,21.42
Dayr al Balaḩ|700|31.42,34.35
Ferizaj|1960|42.37,21.16
Shirakawa|769|37.12,140.26
Itanagar|1961|27.09,93.61
Esfarāyen|1192|37.08,57.51
Drummondville|173|45.88,-72.48
Comitancillo|1662|15.09,-91.75
Sonsonate|1962|13.72,-89.72
Wenshang|27|35.73,116.50
Ipirá|111|-12.16,-39.74
Mölndal|500|57.66,12.01
Huntington Park|79|33.98,-118.23
Meïganga|1031|6.52,14.30
La Roche-sur-Yon|832|46.67,-1.43
Tutóia|343|-2.76,-42.27
Kurkali Sindh Pakistan|17|25.94,68.82
Chikuma|751|36.53,138.09
Mingshui|22|47.18,125.90
Ogōri|194|33.39,130.55
Azrou|279|33.43,-5.22
Galátsi|457|38.02,23.75
Lancaster|198|40.04,-76.31
Jaitpur|232|28.51,77.33
Huiqu|27|36.27,119.05
Aş Şāliḩīyah al Jadīdah|667|30.63,31.94
Narasapur|177|16.43,81.70
Cachoeiras de Macacu|43|-22.46,-42.65
Coconut Creek|322|26.25,-80.18
Wendo|680|6.60,38.42
San Felipe|811|-32.75,-70.73
Dhone|177|15.40,77.87
Irati|156|-25.47,-50.65
Gannan|22|47.92,123.50
Offenburg|497|48.47,7.94
Craigavon|788|54.45,-6.39
Aboisso|1433|5.47,-3.21
Lamongan|95|-7.12,112.42
Pánlóngchéng Jīngjì Kāifāqū|10|30.69,114.27
Nabarūh|492|31.10,31.30
Leander|131|30.58,-97.85
Mikhaylovsk|664|45.13,42.03
Rājgarh|94|28.64,75.39
Sahagún|599|8.95,-75.44
Jian’ou|66|27.04,118.32
Idaho Falls|1039|43.47,-112.03
Kotlas|782|61.26,46.65
Fundación|594|10.52,-74.19
Veliko Tŭrnovo|1963|43.08,25.63
Tashan|28|34.34,117.57
San Rafael|79|37.97,-122.53
Jixian|22|46.73,131.13
Hezuo|72|34.99,102.91
Azua|1964|18.45,-70.73
Wanchaq|669|-13.52,-71.97
Chalkída|1965|38.46,23.60
Oltinko‘l|816|43.07,58.90
Ullal|33|12.81,74.86
Ābādeh|260|28.83,53.17
Abadeh|260|31.16,52.65
Manaoag|1261|16.04,120.49
Rio Bonito|43|-22.71,-42.61
Langenfeld|317|51.11,6.95
Umm Al Quwain City|1966|25.56,55.56
Haizhou|28|34.58,119.13
Pierrefonds|173|45.46,-73.89
Noblesville|360|40.05,-86.01
Panna|148|24.72,80.19
Dilling|1702|12.05,29.65
Longgu|28|34.90,116.81
Yigou|44|35.81,114.32
Santo Tomé|337|-31.66,-60.77
Yagoua|857|10.34,15.23
Marietta|584|33.95,-84.55
San Francisco|143|-31.42,-62.08
Tauá|122|-6.00,-40.29
Verkhnyaya Pyshma|216|56.97,60.58
As-Suwayda|1967|32.71,36.57
Fairfield|1357|41.14,-73.26
Talnakh|299|69.49,88.40
Langtoucun|29|40.04,124.34
Owensboro|490|37.77,-87.11
Jose Rizal|1082|8.88,117.50
Eastvale|79|33.96,-117.56
Sarpsborg|1731|59.28,11.11
Simpang Renggam|367|1.82,103.31
El Palomar|514|-34.62,-58.60
Acará|215|-1.96,-48.20
Royal Oak|475|42.49,-83.14
Minami-Sōma|769|37.63,140.98
Camacupa|773|-12.02,17.48
Mot’a|627|11.08,37.87
Slutsk|1420|53.02,27.54
Gola Gokarannāth|102|28.08,80.47
Mbera|1958|15.86,-5.79
Zarand|522|30.81,56.56
Petroúpolis|457|38.04,23.68
Stralsund|1170|54.31,13.08
Brentwood|79|37.93,-121.70
Juruti|215|-2.15,-56.09
Goz Beida|1968|12.23,21.41
Gohad|148|26.43,78.44
Golpāyegān|204|33.45,50.29
Fraijanes|324|14.47,-90.44
Kitahiroshima|154|42.98,141.57
Mpanda|1969|-3.17,29.40
Cruz Alta|217|-28.64,-53.61
Xiaoweizhai|67|26.19,107.51
Baki|179|-7.61,110.78
Cerro de Pasco|1970|-10.67,-76.25
Mikhaylovka|321|50.06,43.23
Solnechnogorsk|1027|56.18,36.97
Villach|1617|46.61,13.86
Antu|50|43.10,128.91
Bañga|291|6.42,124.78
Benalmádena|444|36.60,-4.57
Wani|13|20.06,78.95
Ardakān|612|32.31,54.02
Menzel Bourguiba|1404|37.15,9.79
Dubuque|1115|42.50,-90.66
Wallasey|30|53.42,-3.06
Kamphaeng Phet|1971|16.48,99.52
Koga|194|33.73,130.47
Comayagua|1459|14.46,-87.64
Thiruvarur|64|10.77,79.64
Upleta|45|21.74,70.28
Suozhen|27|36.95,118.10
Ishikari|154|43.24,141.35
Tessaoua|762|13.76,7.99
Cerdanyola del Vallès|182|41.49,2.14
Vinto|377|-17.39,-66.32
Kayes|1601|-4.20,13.29
Marseille 12|362|43.30,5.44
Brookline|466|42.33,-71.12
Novi|475|42.48,-83.48
Jaguariúna|14|-22.71,-46.99
Littlehampton|30|50.81,-0.54
Er Roseires|1209|11.87,34.39
Tokoname|129|34.88,136.85
Arsen’yev|502|44.16,133.27
Shwegu|1673|24.23,96.79
Viseu|215|-1.20,-46.14
Hanyū|243|36.17,139.53
Ṣāleḥīeh|41|35.51,51.19
Des Plaines|113|42.03,-87.88
Beliatta|1660|6.05,80.73
Kampong Dungun|410|3.22,101.32
Hameln|580|52.10,9.36
Carrara|756|44.08,10.10
Taifu|2|28.98,105.64
Los Patios|401|7.84,-72.50
Mnihla|1306|36.85,10.11
Carson City|477|39.16,-119.77
Padangpanjang|338|-0.46,100.41
Orland Park|113|41.63,-87.85
San Pedro Ayampuc|324|14.78,-90.45
Oumé|927|6.38,-5.42
Mpondwe|1090|0.04,29.72
Nūzvīd|177|16.79,80.85
Frutal|110|-20.02,-48.94
Ngã Năm|212|9.57,105.60
Bartlett|441|35.20,-89.87
Glogovac|544|42.63,20.89
Beitbridge|1972|-22.22,30.00
Guerara|1376|32.79,4.50
Toki|708|35.35,137.18
Woodland|79|38.68,-121.77
Lonavla|13|18.75,73.41
Loum|239|4.72,9.74
Shiqiaozi|27|36.16,119.26
Una|45|20.82,71.04
Jidong|22|45.26,131.12
São Gabriel|217|-30.34,-54.32
Lehi|1107|40.39,-111.85
Ouled Djellal|1973|34.43,5.06
Fenyi|127|27.81,114.67
Racibórz|901|50.09,18.22
White Plains|31|41.03,-73.76
Uzlovaya|609|53.98,38.16
Paombong|607|14.83,120.79
Weleri|179|-6.97,110.07
Chonglong|2|29.78,104.85
Sayama|107|34.52,135.56
Xinglongshan|50|43.96,125.47
Choshi|327|35.73,140.83
San Pedro de Jujuy|980|-24.23,-64.87
Al Ḩāmūl|1181|31.31,31.15
Fort Beaufort|305|-32.77,26.63
Benevento|349|41.13,14.78
Arcadia|79|34.14,-118.04
Reston|644|38.97,-77.34
Friedrichshafen|497|47.66,9.48
Batatais|14|-20.89,-47.59
Finote Selam|627|10.70,37.27
Barkam|2|31.90,102.22
Sakurai|755|34.50,135.85
Chaiyaphum|1974|15.81,102.03
Tongchuan|2|31.09,105.09
Shibuzi|27|36.12,119.10
Uttaradit|1975|17.63,100.09
Lixian|72|34.19,105.17
Murakami|393|38.23,139.48
Larbaâ|818|36.56,3.15
Hongqiao|92|26.77,112.11
Sérres|850|41.08,23.55
Antsalova|1976|-18.67,44.62
Trenčín|1977|48.89,18.04
Žižkov|282|50.08,14.45
Changbai|50|41.42,128.20
Zhutuo|1|29.02,105.85
Korçë|1978|40.62,20.78
San Andrés|1979|12.58,-81.70
Patzún|1636|14.68,-91.01
Będzin|901|50.33,19.13
Sillod|13|20.30,75.65
Kırklareli|1672|41.74,27.23
Colón|1007|-32.22,-58.14
Ocala|322|29.19,-82.14
Kisela Voda|618|41.95,21.50
Nikšić|1980|42.77,18.94
Dingtao|27|35.07,115.57
Clay|31|43.19,-76.17
Myaungmya|1035|16.60,94.92
Omoa|392|15.78,-88.04
Dongxi|1|28.76,106.66
Los Dos Caminos|757|10.49,-66.83
Monte Alegre|215|-2.00,-54.08
Arzew|390|35.85,-0.32
Petauke|829|-14.24,31.32
Kanbe|68|16.71,96.00
Täby|210|59.44,18.07
South Vineland|914|39.45,-75.03
Lorient|1061|47.75,-3.37
Sanford|322|28.80,-81.27
Juye|27|35.39,116.07
Ekangala|26|-25.67,28.73
Yavné|947|31.88,34.74
Dapaong|1981|10.86,0.21
Felgueiras|994|41.37,-8.19
Serian|707|1.17,110.57
Streatham|30|51.43,-0.13
Göppingen|497|48.70,9.65
Zgierz|478|51.86,19.41
Caucasia|147|7.99,-75.19
Bowie|517|38.94,-76.73
Simpang Empat|410|4.95,100.63
Port Coquitlam|459|49.27,-122.77
Invercargill|1982|-46.40,168.35
Volzhsk|952|55.87,48.36
Kokomo|360|40.49,-86.13
Chornomors’k|350|46.30,30.66
Sarcelles|141|49.00,2.38
Jatiwangi|114|-6.73,108.26
Acámbaro|197|20.03,-100.72
Vigevano|235|45.31,8.85
Kawthoung|1251|9.98,98.55
Pessac|963|44.81,-0.63
Imarichō-kō|1048|33.27,129.88
Magsaysay|165|6.77,125.18
Patnos|1484|39.22,42.86
Santa Rosa de Cabal|625|4.87,-75.62
Sīra|33|13.74,76.90
Baekrajan|179|-6.77,110.85
Wayne|914|40.93,-74.28
União da Vitória|156|-26.23,-51.09
Kraaifontein|61|-33.85,18.72
Hardenberg|1333|52.58,6.62
Ivry-sur-Seine|141|48.82,2.38
Kokubu-matsuki|511|31.73,130.77
San Francisco El Alto|1593|14.94,-91.44
Chikhli|13|20.35,76.26
Veles|1983|41.72,21.77
Al Wāsiţah|576|29.34,31.21
Tabaco|1203|13.36,123.73
Jing'an|28|34.50,116.92
Pianura|349|40.86,14.17
Kogalym|877|62.27,74.48
Jhārgrām|65|22.45,86.99
Évreux|1210|49.02,1.15
Bootle|30|53.47,-3.02
Santee|79|32.84,-116.97
Emin|75|46.53,83.63
Ponte Nova|110|-20.42,-42.91
Orito|1984|0.67,-76.87
Longtan|1|28.76,108.96
Shenliu|92|29.41,112.16
Lop Buri|1985|14.80,100.65
Ksar|1986|18.10,-15.96
Görlitz|530|51.16,14.99
Dublin|79|37.70,-121.94
St. Albert|245|53.63,-113.64
Hagere Maryam|638|5.63,38.24
Stolberg|317|50.77,6.23
Ash Shāmīyah|843|31.96,44.60
Ávila|876|40.66,-4.70
Moreno|187|-8.12,-35.09
Maocun|28|34.38,117.25
Mongaguá|14|-24.09,-46.62
Harsīn|493|34.27,47.59
Santa Luzia|343|-3.96,-45.66
Sundsvall|1987|62.39,17.31
Bebington|30|53.35,-3.02
El Hatillo|757|10.42,-66.83
Legnano|235|45.60,8.92
Taquara|217|-29.65,-50.78
Vénissieux|572|45.70,4.89
Kagaznāgār|42|19.33,79.47
Cergy|141|49.04,2.08
Ālbū Kamāl|943|34.45,40.92
Trảng Bom|254|10.95,107.01
Ban Pong|1509|13.82,99.88
Krymsk|357|44.93,37.99
Huangpi|10|30.88,114.38
Shanhecun|22|45.71,128.58
Biała Podlaska|809|52.03,23.12
Bhātāpāra|315|21.73,81.95
Yantongshan|50|43.29,126.01
Kāsībugga|177|18.76,84.42
Guarabira|383|-6.85,-35.49
Hasanpur|102|28.72,78.28
Clichy|141|48.90,2.31
Na Di|1394|14.12,101.78
Guiren|28|33.67,118.19
Chongwe|136|-15.33,28.68
Maulavi Bāzār|1036|24.49,91.77
Palm Harbor|322|28.08,-82.76
Kan’onjichō|689|34.13,133.65
Santo Tomas|345|14.11,121.14
Linares|444|38.10,-3.64
Lohārdagā|238|23.43,84.68
Kentau|1063|43.52,68.50
Manicoré|135|-5.81,-61.30
Marinilla|147|6.17,-75.34
Medford|466|42.42,-71.11
Kidderminster|30|52.39,-2.25
Myaydo|1465|19.37,95.22
Cheremkhovo|491|53.15,103.08
Morley|30|53.74,-1.60
Taquaritinga|14|-21.41,-48.50
Jahāngīrābād|102|28.41,78.11
Sherkot|102|29.33,78.57
Siu Lek Yuen|596|22.38,114.21
Kātrās|238|23.80,86.30
El Menia|1988|30.58,2.88
Minbu|1465|20.18,94.88
Zhongxing|28|33.70,118.68
Halabja|1989|35.18,45.99
Talagante|60|-33.66,-70.93
Langxiang|22|46.95,128.87
Kaffrine|1990|14.11,-15.55
Catacaos|486|-5.27,-80.68
Garoowe|1991|8.40,48.48
Kota Sambas|445|1.36,109.30
Coruripe|311|-10.13,-36.18
Mācherla|177|16.48,79.44
Naksalbāri|65|26.68,88.22
Sankarankovil|64|9.17,77.54
Mulbāgal|33|13.16,78.39
Paris 09 Opéra|141|48.87,2.34
Kolaboui|1356|10.80,-14.40
Midwest City|446|35.45,-97.40
Içara|456|-28.71,-49.30
Kandukūr|177|15.22,79.90
Nonoichi|626|36.53,136.62
Margate|322|26.24,-80.21
Tiruvalla|369|9.38,76.57
Roshanpura|18|28.60,76.99
Villa Hayes|1992|-25.09,-57.53
Thanbyuzayat|657|15.97,97.73
Andradina|14|-20.90,-51.38
Andradas|110|-22.07,-46.57
Bergama|100|39.12,27.18
Ponnūru|177|16.07,80.55
Vargem Grande|343|-3.54,-43.92
Boufarik|818|36.57,2.91
Chitral|62|35.85,71.79
South Whittier|79|33.95,-118.04
Bageqi|75|37.14,79.84
Saint-André|1324|-20.96,55.65
Kollegāl|33|12.15,77.11
Tinley Park|113|41.57,-87.78
Hamada|1144|34.88,132.08
Mukandpur|18|28.74,77.18
Bandō|946|36.07,139.87
Anamur|558|36.08,32.84
Suiling|22|47.23,127.11
Pflugerville|131|30.44,-97.62
Mafraq|1720|32.34,36.21
Wenxing|92|28.68,112.88
Unjha|45|23.80,72.39
Frankfurt (Oder)|1212|52.35,14.55
Fichē|638|9.80,38.73
Zhigulëvsk|283|53.40,49.51
Alenquer|215|-1.94,-54.74
Yingli|27|37.06,118.81
Sakaidechō|689|34.32,133.84
Kāmyārān|784|34.80,46.94
Chhibrāmau|102|27.15,79.50
Borūjen|1450|31.97,51.29
As Sawānī|1328|32.72,13.07
Nūrābād|260|30.11,51.52
Tilhar|102|27.96,79.74
Dehdasht|1639|30.79,50.57
New Brunswick|914|40.49,-74.45
Annaka|749|36.33,138.90
Lunglei|888|22.89,92.74
Jahangira|62|33.96,72.22
Grand Forks|1518|47.93,-97.03
Emmen|1865|52.78,6.91
Phra Phutthabat|1873|14.73,100.80
Reyhanlı|714|36.27,36.57
Baishishan|50|43.58,127.57
Fountain Valley|79|33.71,-117.95
Hoskote|33|13.07,77.80
Hendala|473|6.99,79.88
Haripur|62|34.00,72.93
Minokamo|708|35.48,137.02
Roslavl’|822|53.95,32.86
Stourbridge|30|52.46,-2.14
Byasanagar|267|20.96,86.13
Três Pontas|110|-21.37,-45.51
Ninghai|27|37.38,121.61
Manfredonia|854|41.63,15.92
Veszprém|1993|47.09,17.91
Anlong Veaeng|1994|14.23,104.08
Bayt Lāhyā|700|31.55,34.50
Foligno|1503|42.95,12.70
Zhuzhai|28|34.76,116.81
Purbalingga|179|-7.39,109.36
Xam Nua|1995|20.42,104.05
Diamond Bar|79|34.03,-117.81
Kitgum|1237|3.28,32.89
Baden-Baden|497|48.76,8.24
Bada Barabīl|267|22.11,85.39
Hattingen|317|51.40,7.19
Sāmalkot|177|17.06,82.18
Caacupé|1996|-25.39,-57.14
Mukō|222|34.97,135.70
Karīmganj|334|24.87,92.36
Livingston|489|55.90,-3.52
Umm Ruwaba|726|12.91,31.22
Ushuaia|1997|-54.81,-68.32
Nōgata|194|33.74,130.72
Bobbili|177|18.57,83.36
Jinji|47|23.23,110.83
Fana|1439|12.78,-6.96
Marseille 11|362|43.29,5.44
Taunton|466|41.90,-71.09
Fussa|23|35.74,139.32
Ambalangoda|1660|6.24,80.05
Batac City|1261|18.06,120.56
Oak Lawn|113|41.71,-87.76
Union|914|40.70,-74.26
Ankeny|1115|41.73,-93.61
Battir|1300|31.70,35.12
Malārd|41|35.67,50.98
Weining|67|26.85,104.23
Mettur|64|11.79,77.80
Chicopee|466|42.15,-72.61
Sattenapalle|177|16.39,80.15
San Vicent del Raspeig|382|38.40,-0.53
Castlereagh|788|54.57,-5.88
Kettering|30|52.40,-0.73
Morondava|1998|-20.29,44.28
Paudalho|187|-7.90,-35.18
Qingfu|2|28.44,104.52
Jamrud|62|34.00,71.38
Pirapora|110|-17.34,-44.94
Daokou|44|35.57,114.52
Okcheon|368|36.30,127.57
Tirūrangādi|369|11.04,75.92
Yashan|47|22.20,109.94
Woluwe-Saint-Lambert|319|50.84,4.43
Lingayen|1261|16.02,120.23
Masinloc|607|15.54,119.95
Borovichi|1081|58.39,33.92
Hilden|317|51.17,6.93
Wellingborough|30|52.30,-0.69
Mafra|456|-26.11,-49.81
Tennala|369|10.99,75.94
Aylmer|173|45.40,-75.81
Chakradharpur|238|22.68,85.63
Oberá|868|-27.49,-55.12
Dörtyol|714|36.84,36.23
Limoeiro|187|-7.87,-35.45
Ureña|894|7.92,-72.44
Capitão Poço|215|-1.75,-47.06
Porto Ferreira|14|-21.85,-47.48
Açu|358|-5.58,-36.91
Sendhwa|148|21.69,75.10
Nantai|29|40.92,122.80
São Francisco|110|-15.95,-44.86
Palmares|187|-8.68,-35.59
Sukuta|1634|13.41,-16.71
Balai Pungut|249|1.06,101.29
Talegaon Dābhāde|13|18.74,73.68
Potenza|1954|40.64,15.81
Changleng|127|28.70,115.82
Saint-Michel|173|45.57,-73.62
Hiriyūr|33|13.94,76.62
Rolim de Moura|546|-11.80,-61.80
Chino|751|35.99,138.15
Mocoa|1984|1.15,-76.65
Boudouaou|1999|36.73,3.41
Registro|14|-24.49,-47.84
Mizuho|708|35.39,136.67
Anjangaon|13|21.17,77.31
Mon Repos|2000|10.28,-61.45
Canguçu|217|-31.39,-52.68
Hutang|28|31.53,119.49
Pul-e Khumrī|1574|35.94,68.72
Berwyn|113|41.85,-87.79
Sanchuan|48|26.75,100.66
Charkhi Dādri|232|28.59,76.27
Châu Phong|633|10.72,105.13
Caleta Olivia|1645|-46.45,-67.52
Ujhāni|102|28.00,79.01
Manhattan|719|39.18,-96.57
Honiara|2001|-9.43,159.95
Fier|1929|40.73,19.56
Trairi|122|-3.28,-39.27
Sitou|27|36.31,118.41
Kaédi|2002|16.15,-13.51
Bankra|65|22.60,88.28
Mendaha|483|-1.02,103.59
Forest|319|50.82,4.33
Dabhoi|45|22.18,73.43
Kūt-e ‘Abdollāh|378|31.24,48.66
Zibihu|48|26.11,99.95
Mutsu|882|41.29,141.22
Teghra|183|25.49,85.94
Baidi|1|31.06,109.59
Sleman|744|-7.72,110.36
Gaogou|28|34.02,119.19
Espinal|562|4.15,-74.88
Huauchinango|180|20.17,-98.05
Vranje|253|42.55,21.90
Kirishi|1689|59.47,32.04
Gölcük|915|40.72,29.82
Khartsyzk|354|48.04,38.14
Linghai|29|41.17,121.37
Turbaco|344|10.33,-75.41
Dongola|2003|19.18,30.48
Paita|486|-5.09,-81.11
Kendale Lakes|322|25.71,-80.41
Smyrna|584|33.88,-84.51
Dearborn Heights|475|42.34,-83.27
Humaitá|135|-7.52,-63.03
Longshi|1|30.21,106.46
Hermanus|61|-34.42,19.23
Moncalieri|372|45.00,7.68
Rhodes|2004|36.44,28.22
Obra|102|24.42,82.99
Kobo|627|10.03,39.85
Xuzhuang|28|34.30,117.46
Sankt Augustin|317|50.78,7.20
Dương Nội|34|20.98,105.75
Ayapel|599|8.31,-75.14
Tiruvallur|64|13.14,79.91
Mandapeta|177|16.86,81.93
Kutu|1864|-2.72,18.15
Tirur|369|10.91,75.92
Porterville|79|36.07,-119.02
Kimilili|1870|0.79,34.72
Piscataway|914|40.50,-74.40
Kandi|1909|11.13,2.94
Pandak|744|-7.91,110.29
Ropar|191|30.97,76.53
Gongyi|44|34.76,113.01
Al Badārī|564|26.99,31.42
Netivot|1057|31.42,34.59
Hendersonville|441|36.30,-86.62
Roeselare|563|50.95,3.12
Melo|2005|-32.37,-54.16
Papatoetoe|203|-36.97,174.84
Eisen|598|35.97,128.93
Eilat|1057|29.56,34.95
Dangila|627|11.27,36.83
Bonga|1887|7.29,36.24
Kapenguria|2006|1.24,35.11
Ezhva|1015|61.81,50.73
Nāmakkal|64|11.22,78.17
Toumodi|929|6.56,-5.02
Cuneo|372|44.39,7.55
Qinnan|28|33.25,119.91
Barabai|463|-2.58,115.38
Arcot|64|12.91,79.32
Liski|306|50.98,39.50
Gelan|1|30.04,107.12
Zvyahel|971|50.59,27.61
Lāharpur|102|27.71,80.90
Impasugong|419|8.31,125.00
Trần Văn Thời|1067|9.08,104.98
Kudamatsu|961|34.01,131.87
Kuala Selangor|380|3.35,101.25
Vryburg|746|-26.96,24.73
Bolvadin|999|38.71,31.05
Dalianwan|29|39.03,121.69
Changling|50|44.27,123.98
Chumphon|2007|10.50,99.18
Mozambique|404|-15.03,40.73
Tirhanimîne|309|35.24,-3.95
Viramgām|45|23.13,72.05
Hoàng Liệt|34|20.96,105.84
Zarrīn Shahr|204|32.39,51.38
San Rafael|174|10.96,-71.73
Rocky Mount|347|35.94,-77.79
Corvallis|467|44.56,-123.26
Eschweiler|317|50.82,6.27
Berrouaghia|1365|36.14,2.91
Tsévié|139|6.43,1.21
Ełk|1267|53.83,22.36
San Antonio|1060|-25.42,-57.55
Aïn Touta|896|35.38,5.90
Olympia|399|47.04,-122.90
Valdosta|584|30.83,-83.28
Asadābād|565|34.78,48.12
Islāmpur|65|26.27,88.19
Naviraí|351|-23.07,-54.19
Bonan|48|25.46,99.53
Zile|1444|40.30,35.89
Serowe|2008|-22.39,26.71
Dibaya-Lubwe|586|-4.16,19.86
Karād|13|17.29,74.18
Hanford|79|36.33,-119.65
Kampung Bukit Baharu|520|2.22,102.29
Kawm Ḩamādah|846|30.76,30.70
Lubao|607|14.94,120.60
Shibirghān|2009|36.67,65.75
Hashtgerd|225|35.96,50.68
'Ārdamatā|1290|13.48,22.49
My Drarga|436|30.38,-9.47
Zhuyi|1|31.03,109.39
Yanam|177|16.73,82.21
Klaeng|1583|12.78,101.65
Świętochłowice|901|50.30,18.92
Rumonge|2010|-3.97,29.44
Ābu Road|94|24.48,72.78
Yongqing|72|34.75,106.13
Castle Rock|425|39.37,-104.86
Linqiong|2|30.42,103.46
Snizhne|354|48.02,38.76
Greenwood|360|39.61,-86.11
Takizawa|892|39.80,141.13
Brazlândia|137|-15.68,-48.20
At Tall|1558|33.61,36.31
Amuntai|463|-2.42,115.25
Hà Giang|1515|22.82,104.98
Nuevo Casas Grandes|211|30.42,-107.91
Hempstead|31|40.71,-73.62
Buthidaung Town|1228|20.88,92.53
Wellington|61|-33.64,19.01
Piedade|14|-23.71,-47.43
Raxaul|183|26.98,84.85
Moonniyur|369|11.06,75.90
Novato|79|38.11,-122.57
Kettering|346|39.69,-84.17
Bellevue|606|41.14,-95.89
Tlokweng|2011|-24.67,25.97
Barwāni|148|22.03,74.90
Qishan|25|29.84,117.72
Vyaz’ma|822|55.21,34.30
Buriticupu|343|-4.32,-46.45
Barrow in Furness|30|54.11,-3.23
Videira|456|-27.01,-51.15
Besuki|95|-7.73,113.70
Rîbniţa|1317|47.77,29.01
Aurora|103|44.00,-79.47
Lanshan|28|33.94,117.72
Mangina|905|0.60,29.31
Shoreline|399|47.76,-122.34
Decatur|1110|34.61,-86.98
Luau|935|-10.71,22.22
Oued Rhiou|1488|35.96,0.92
Anjiang|92|27.32,110.10
San Fernando|2000|10.28,-61.47
Xinqing|22|48.29,129.52
Gapyeong|265|37.83,127.51
Ksar Hellal|1658|35.65,10.89
Paramount|79|33.89,-118.16
Beledweyne|2012|4.74,45.20
Placetas|1002|22.31,-79.65
Saint-Quentin|1029|49.85,3.29
Mpulungu|1229|-8.76,31.11
Tønsberg|1913|59.27,10.41
Bisceglie|854|41.24,16.50
Kottayam|369|9.59,76.52
Pruszków|178|52.17,20.81
Bozüyük|1808|39.91,30.04
Tiruttangal|64|9.48,77.83
Minamiuonuma|393|37.08,138.87
Bossangoa|2013|6.49,17.46
Artur Nogueira|14|-22.57,-47.17
Taliwang|654|-8.74,116.85
Port Arthur|131|29.89,-93.94
Petlād|45|22.48,72.80
Dorbod|22|46.86,124.44
Sesvete|458|45.83,16.12
Yutan|92|28.26,112.56
Abington|198|40.12,-75.12
Anderson|360|40.11,-85.68
Wedi|179|-7.74,110.58
Jālaun|102|26.15,79.34
Ahu|28|34.38,118.60
Pátzcuaro|416|19.51,-101.61
Torrelavega|1248|43.35,-4.05
Hidaka|243|35.92,139.36
Satte|243|36.07,139.73
Djemmal|1658|35.62,10.76
Periya Semūr|64|11.36,77.69
Ahlen|317|51.76,7.89
Tamiami|322|25.76,-80.40
Aïn Defla|1760|36.26,1.97
Kas|529|12.51,24.29
Paris 05 Panthéon|141|48.84,2.35
Nazarovo|299|56.01,90.42
Hulu Langat|380|3.11,101.81
Rubizhne|716|49.01,38.38
Villa Bruzual|1198|9.33,-69.12
Rāmganj|77|23.10,90.85
Madhupur|238|24.27,86.64
Dhūri|191|30.37,75.87
Pazardzhik|2014|42.20,24.33
Klimovsk|1027|55.36,37.53
South Croydon|30|51.36,-0.09
Towson|517|39.40,-76.60
Naic|345|14.32,120.77
Challakere|33|14.32,76.65
Bayan|22|46.08,127.39
Etāwa|148|24.18,78.20
Zouérat|2015|22.74,-12.47
North Chicopee|466|42.18,-72.60
Shijōnawate|107|34.73,135.68
Elda|382|38.48,-0.79
Drean|1890|36.68,7.75
Licha|27|36.06,119.78
Pingjin|1|30.61,107.54
Chiplūn|13|17.53,73.51
Cần Giờ|8|10.41,106.95
Mandlā|148|22.60,80.37
Olímpia|14|-20.74,-48.91
Ābyek|590|36.07,50.55
São José do Rio Pardo|14|-21.60,-46.89
Biel/Bienne|1494|47.14,7.25
Sarasota|322|27.34,-82.53
Šabac|253|44.75,19.69
Narail|214|23.16,89.50
Kalasin|2016|16.43,103.51
Lesnoy|216|57.62,63.08
Canterbury|30|51.28,1.08
Bhīmunipatnam|177|17.89,83.45
Eqbāliyeh|812|36.23,49.92
Cepu|179|-7.15,111.59
Kaga-Bandoro|2017|6.99,19.19
Luang Prabang|2018|19.89,102.15
Sharifabad|11|33.43,73.36
Canoinhas|456|-26.18,-50.39
Mawlai-Mawïong|1374|25.62,91.88
Cuango-Luzamba|1009|-9.15,18.04
Caxito|468|-8.58,13.66
Shilin|48|24.82,103.33
Jinotega|2019|13.09,-86.00
Berëzovskiy|537|55.67,86.27
Waterloo|391|8.34,-13.07
Dunfermline|489|56.07,-3.46
Dompu|654|-8.54,118.46
Kavanur|64|13.00,80.08
Granja|122|-3.12,-40.83
Reghaïa|126|36.74,3.34
Liguo|27|34.55,117.33
Huangnihe|50|43.56,128.02
Viljoenskroon|539|-27.21,26.95
Tallang-dong|604|33.49,126.48
Saint-Jérôme|173|45.78,-74.00
West Haven|1357|41.27,-72.95
Miyakojima|852|24.79,125.31
Rosemead|79|34.08,-118.07
Sabinas|421|27.86,-101.12
Bad Salzuflen|317|52.09,8.74
Cuenca|1252|40.07,-2.13
Derbendîxan|361|35.11,45.69
Euskirchen|317|50.66,6.79
Estancia|620|11.46,123.15
Opava|917|49.94,17.90
Yecheon|598|36.66,128.46
Pithāpuram|177|17.12,82.25
Al Khafjī|259|28.44,48.49
Jackson|914|39.78,-74.86
Highland|79|34.13,-117.21
Kāndi|65|23.96,88.04
San José de las Lajas|1863|22.96,-82.15
Jelgava|2020|56.65,23.71
Mamoudzou|2021|-12.78,45.23
Meerbusch|317|51.25,6.69
Sangarédi|1356|11.10,-13.77
Idappadi|64|11.59,77.84
Manzhouli|85|49.60,117.43
Caaguazú|2022|-25.47,-56.02
Huguo|2|28.59,105.37
Liuji|28|34.36,117.05
Asenovgrad|825|42.02,24.87
Sāhibābād Daulotpur|18|28.75,77.11
Bandar Labuan|593|5.28,115.25
Mount Prospect|113|42.07,-87.94
Punganūru|177|13.37,78.57
Liangzhai|28|34.50,116.75
Wolfenbüttel|580|52.16,10.54
Huyton|30|53.41,-2.84
Bhamo|1673|24.25,97.23
Rio de Mouro|579|38.77,-9.33
Hürth|317|50.87,6.87
Luputa|1096|-7.16,23.70
Jaguaquara|111|-13.53,-39.97
Barry|752|51.40,-3.28
Odienné|2023|9.51,-7.56
San Josecito|894|7.66,-72.22
Boghni|1590|36.54,3.95
Niort|963|46.32,-0.46
Ghātāl|65|22.66,87.73
Burauen|977|10.98,124.89
Odivelas|579|38.79,-9.18
Hamura|23|35.76,139.32
Colton|79|34.07,-117.31
San Marcos|566|13.66,-89.18
Sibonga|333|10.02,123.62
Konan|796|35.00,136.10
Wangji|28|33.98,117.75
Boa Viagem|122|-5.13,-39.73
Belfort|1305|47.64,6.85
Giurgiu|2024|43.89,25.96
Sāgar|33|14.16,75.03
Sihor|45|21.71,71.96
Huacho|1214|-11.12,-77.61
Mūndka|18|28.68,77.03
Al Mayādīn|943|35.02,40.45
Belorechensk|357|44.77,39.87
El Banco|594|9.00,-73.98
San Bernardino Tlaxcalancingo|180|19.03,-98.28
Himimachi|693|36.86,136.99
Dumyāţ al Jadīdah|867|31.43,31.68
Bafang|748|5.16,10.18
Chelghoum el Aïd|1925|36.16,6.17
Deglur|13|18.55,77.58
Acopiara|122|-6.10,-39.45
Meikle Earnock|489|55.75,-4.03
Hamilton|489|55.77,-4.03
Madhepura|183|25.92,86.79
Modica|471|36.86,14.76
Bāndarban|77|22.20,92.22
Nanzhou|92|29.36,112.41
Pocatello|1039|42.87,-112.45
Bradenton|322|27.50,-82.57
Pirojpur|1152|22.58,89.98
Swedru|1119|5.54,-0.70
Bukit Tengah|1065|5.35,100.44
Bārāmati|13|18.15,74.58
Mahāsamund|315|21.11,82.09
Narva|2025|59.38,28.19
Jinka|1142|5.65,36.65
Nelson|2026|-41.27,173.28
Ain El Aouda|186|33.80,-6.79
Weymouth|466|42.22,-70.94
Sittingbourne|30|51.34,0.73
Port Charlotte|322|26.98,-82.09
Tharyarwady|1020|17.65,95.79
Yunjin|2|29.08,105.64
Bom Despacho|110|-19.74,-45.25
Normal|113|40.51,-88.99
Ajaccio|2027|41.92,8.74
Jagüey Grande|1361|22.53,-81.13
Javānrūd|493|34.81,46.49
Macclesfield|30|53.26,-2.13
Az̧ Z̧a‘āyin|1168|25.58,51.48
Teramo|1511|42.66,13.70
Bahlā’|1759|22.98,57.30
Sidhi|148|24.40,81.88
Luojing|0|31.48,121.34
Krasnokamensk|785|50.09,118.03
Guapimirim|43|-22.54,-42.98
Spring|131|30.08,-95.42
Presidente Franco|874|-25.56,-54.61
Allapattah|322|25.81,-80.22
Okaya|751|36.06,138.05
Durbanville|61|-33.83,18.65
Dullewala|11|31.83,71.44
Kérou|2028|10.83,2.10
Pir Jo Goth|17|27.59,68.62
Gravesend|30|51.44,0.37
Pemangkat|445|1.17,108.97
Richland|399|46.29,-119.28
Eastleigh|30|50.97,-1.35
San Miguel Zinacantepec|189|19.28,-99.74
Euless|131|32.84,-97.08
Sau Mau Ping|2029|22.32,114.23
Eldorado|868|-26.40,-54.62
Campo Belo|110|-20.90,-45.28
Kāsaragod|369|12.50,74.99
Garhchiroli|13|20.18,80.01
Blue Springs|616|39.02,-94.28
Cajicá|465|4.92,-74.03
Koumra|2030|8.92,17.55
East Pensacola Heights|322|30.43,-87.18
Kalamata|2031|37.04,22.11
As Sāḩil|564|27.06,31.34
Puttūr|177|13.44,79.55
Diffa|2032|13.32,12.61
Jalor|94|25.35,72.62
Nirgua|1133|10.15,-68.56
Samāna|191|30.15,76.20
Bangassou|2033|4.74,22.82
Cerignola|854|41.27,15.90
Aranjuez|89|40.03,-3.60
Rāzampeta|177|14.20,79.16
Wāri|13|21.15,79.01
Chilanga Township|136|-15.57,28.27
Kwaggafontein|747|-25.33,28.94
Shella|1374|25.18,91.64
Hacienda Heights|79|33.99,-117.97
Fangcun|28|34.09,117.47
Palmaner|177|13.20,78.75
Xihu|35|23.96,120.48
Kavála|2034|40.94,24.41
Deolāli|13|19.94,73.83
Lozova|231|48.89,36.31
Nuevitas|789|21.54,-77.26
Suzaka|751|36.65,138.32
Vannes|1061|47.66,-2.76
Kanakapura|33|12.55,77.42
Schweinfurt|213|50.05,10.22
Wokha|1413|26.10,94.26
Neustadt an der Weinstraße|1080|49.35,8.14
Trani|854|41.28,16.41
Sartrouville|141|48.95,2.19
Umred|13|20.85,79.32
Şabbāshahr|41|35.58,51.11
Yongjian|48|25.43,100.21
Bandar-e Torkaman|1016|36.90,54.07
Iwade|745|34.25,135.32
Maisons-Alfort|141|48.81,2.44
Kālna|65|23.22,88.36
Ribeira do Pombal|111|-10.83,-38.54
Huesca|443|42.14,-0.41
Xiazhuang|48|25.40,100.83
Beberibe|122|-4.18,-38.13
Barbosa|147|6.44,-75.33
Timashyovsk|357|45.62,38.95
Saint-Louis|1324|-21.29,55.41
Lagoa da Prata|110|-20.02,-45.54
Mingcun|27|36.75,119.64
Severomorsk|804|69.07,33.41
Pandamaran|380|3.01,101.42
Phong Thạnh|1067|9.32,105.35
Barra|111|-11.09,-43.14
Chaniá|1410|35.51,24.03
Siena|756|43.32,11.33
Mondlo|87|-27.98,30.72
Domodedovo|1027|55.44,37.75
Chenārān|132|36.65,59.12
Eger|2035|47.90,20.37
Pallichal|369|8.45,77.03
Jacona de Plancarte|416|19.96,-102.31
Pīshvā|41|35.31,51.73
Tāndoni|64|10.93,78.09
Pārvatipuram|177|18.78,83.43
Lingcheng|28|33.82,118.11
Cathedral City|79|33.78,-116.47
Meaux|141|48.96,2.88
Lakewood|914|40.10,-74.22
Kericho|2036|-0.37,35.28
Portici|349|40.82,14.34
Vyshniy Volochëk|684|57.59,34.57
Kotharia|45|22.23,70.82
Ottapalam|369|10.77,76.38
Al Ibrāhīmīyah|667|30.72,31.56
Kurihama|81|35.23,139.70
Elyria|346|41.37,-82.11
Mongo|2037|12.19,18.69
Pulheim|317|51.00,6.81
Bỉm Sơn|371|20.08,105.86
Dīdwāna|94|27.40,74.58
Jardines de la Silla|288|25.63,-100.19
Ostrołęka|178|53.09,21.58
Starachowice|1190|51.04,21.07
Markala|1135|13.68,-6.07
Pensacola|322|30.42,-87.22
Wheaton|113|41.87,-88.11
Kintampo|1729|8.06,-1.73
Mercedes|1203|14.11,123.01
Assi Bou Nif|390|35.69,-0.50
Commerce City|425|39.81,-104.93
Santiago Teyahualco|189|19.66,-99.12
Begampur|18|28.73,77.07
Charikar|1550|35.01,69.17
Arao|420|32.98,130.45
Jinding|48|26.44,99.44
Blois|1383|47.59,1.33
Smethwick|30|52.49,-1.97
Al Marāghah|956|26.70,31.60
Safaga|1131|26.75,33.94
Hoboken|914|40.74,-74.03
Watsonville|79|36.91,-121.76
Kongoussi|1493|13.33,-1.53
Gaddi Annaram|42|17.37,78.52
Coatepec|670|19.45,-96.96
Dumraon|183|25.55,84.15
Miyoshi|274|34.80,132.85
Anapa|357|44.89,37.32
El Kef|2038|36.17,8.70
Évora|2039|38.57,-7.90
Frýdek-Místek|917|49.68,18.35
San Bartolomé de Tirajana|739|27.92,-15.57
Pamplona|401|7.38,-72.65
Nerupperichchal|64|11.16,77.37
Ercolano|349|40.81,14.35
Goshogawara|882|40.80,140.44
Nihommatsu|769|37.58,140.43
Lake Havasu City|188|34.48,-114.32
Qingxichang|1|28.40,108.90
Papantla de Olarte|670|20.45,-97.32
Jaggaiahpet|177|16.89,80.10
Hvidovre|285|55.64,12.48
Jinhua|48|26.54,99.92
Les Abymes|2040|16.27,-61.51
Buguruslan|531|53.66,52.44
El Viejo|1468|12.66,-87.17
Inada|946|36.43,140.52
Marechal Cândido Rondon|156|-24.56,-54.06
Buíque|187|-8.62,-37.16
Menemen|100|38.61,27.07
Extrema|110|-22.85,-46.32
Braintree|30|51.88,0.55
Ilo|1851|-17.63,-71.34
Buzhuang|27|36.91,119.56
Rampur Hat|65|24.18,87.78
Brive-la-Gaillarde|963|45.16,1.53
Chystyakove|354|48.04,38.60
Klinteby Frihed|2041|55.20,11.60
Avedøre|285|55.63,12.46
Khanapuram Haveli|42|17.26,80.17
Arles|362|43.68,4.63
Goālpāra|334|26.18,90.63
Little Havana|322|25.77,-80.23
Tuni|177|17.36,82.55
Shiquan|12|33.04,108.24
Revere|466|42.41,-71.01
Yangtun|28|34.88,116.88
Weymouth|30|50.61,-2.46
Porto Feliz|14|-23.21,-47.52
Chortoq|430|41.07,71.82
Suphan Buri|2042|14.47,100.12
Beauvais|1029|49.43,2.08
Laxmangarh|94|27.82,75.03
Río Tercero|143|-32.18,-64.11
Zhangfeng|48|24.19,97.80
Shāhpur|33|16.70,76.84
West New York|914|40.79,-74.01
Itabirito|110|-20.25,-43.80
Itupiranga|215|-5.13,-49.33
Los Polvorines|514|-34.50,-58.71
Voi|2043|-3.40,38.56
Bhongīr|42|17.52,78.89
Chaozhou|35|22.55,120.54
Tōkamachi|393|37.13,138.77
Puttūr|33|12.76,75.20
Chaeryŏng-ŭp|1083|38.40,125.62
Yucaipa|79|34.03,-117.04
Porto Nacional|864|-10.71,-48.42
Châteauroux|1383|46.81,1.69
São Tomé|2044|0.34,6.73
Sri Dūngargarh|94|28.10,74.01
Kateríni|850|40.27,22.51
Ayodhya|102|26.80,82.20
Natitingou|2028|10.30,1.38
Montesilvano|1511|42.51,14.15
Sampang|95|-7.19,113.24
Mubarakpur|102|26.09,83.29
Pathum Wan|58|13.74,100.52
Ōami|327|35.52,140.32
Yousuo|48|26.03,100.07
Amalāpuram|177|16.58,82.01
Gilroy|79|37.01,-121.57
Tomé|1078|-36.62,-72.96
Hell-Ville|1411|-13.40,48.27
Arsikere|33|13.31,76.26
Fryazevo|1027|55.73,38.46
Phaltan|13|17.99,74.43
Kabale|1090|-1.25,29.99
Zhaozhuang|28|34.74,116.46
Poinciana|322|28.14,-81.46
Ashta|148|23.02,76.72
Sandīla|102|27.07,80.51
Tingo María|1174|-9.30,-76.00
Santa Isabel|14|-23.32,-46.22
Silivri|6|41.07,28.25
Cholet|832|47.06,-0.88
Novena|52|1.32,103.84
Zawiercie|901|50.49,19.42
Ar Rastan|402|34.93,36.73
Sinan|928|34.83,126.11
Bagheria|471|38.08,13.51
Vikārābād|42|17.34,77.90
Naka|946|36.05,140.17
Gummersbach|317|51.03,7.56
Cava Dè Tirreni|349|40.70,14.71
Baruipur|65|22.37,88.43
Rioverde|428|21.93,-99.99
Tanjungagung|170|-3.94,103.80
Oosterhout|1038|51.65,4.86
Gulariyā|1179|28.21,81.35
Banes|838|20.96,-75.72
Miryang|316|35.49,128.75
Fréjus|362|43.43,6.74
Zaragoza|607|15.45,120.80
Butterworth|305|-32.33,28.15
Al Sajaah|171|25.32,55.63
Lahbab|80|25.04,55.59
‘Izbat ‘Alī as Sayyid|846|31.16,30.15
Thái Bình|1516|20.45,106.34
Itapagé|122|-3.69,-39.59
Hatogaya-honchō|243|35.83,139.74
Ciudad de Huajuapan de León|988|17.81,-97.78
Mediaş|1417|46.17,24.35
Khanzhonkivskyi|354|48.10,38.04
Ben Jerrar|436|30.26,-9.50
Bartolomé Masó|1189|20.17,-76.94
Bitlis|1819|38.40,42.11
Kingsport|441|36.55,-82.56
Swakopmund|1815|-22.68,14.53
Choudwar|267|20.54,85.92
Tangzhang|28|34.15,117.25
Levittown|198|40.16,-74.83
Alexandroupoli|2034|40.85,25.88
Aversa|349|40.97,14.21
Shāhābād|33|17.13,76.94
Waiblingen|497|48.83,9.32
Nueva Guinea|2045|11.69,-84.46
Palm Beach Gardens|322|26.82,-80.14
Pantin|141|48.89,2.41
Velletri|130|41.69,12.78
Tha Maka|1767|13.90,99.77
Sultānganj|183|25.24,86.74
Congonhas|110|-20.51,-43.86
Enerhodar|431|47.49,34.66
Acre|1783|32.93,35.08
Patuto|345|14.12,120.97
Mandi Dabwāli|232|29.97,74.70
Tân Uyên|8|11.08,106.79
Buseresere|848|-3.05,31.89
Lingwu|40|38.10,106.34
Taoyuan|28|33.85,117.77
'Alī Ābād-e Katūl|1016|36.91,54.87
Imara Daima Estate|70|-1.32,36.88
Verviers|1160|50.59,5.86
Bordj el Bahri|126|36.79,3.25
San José del Guaviare|2046|2.57,-72.64
Delmiro Gouveia|311|-9.39,-38.00
Rondon do Pará|215|-4.78,-48.07
Nordhorn|580|52.43,7.07
Cocorote|1133|10.32,-68.78
Āgaro|638|7.85,36.65
Port Shepstone|87|-30.74,30.45
Adilcevaz|1819|38.80,42.73
Trichardt|747|-26.49,29.23
Saint-Brieuc|1061|48.52,-2.77
Konch|102|25.99,79.15
Yokkaichi|614|33.54,131.33
Milford|1357|41.22,-73.06
Beisu|49|38.15,114.81
Bandar-e Genāveh|1278|29.58,50.52
Cửa Nam|34|21.02,105.85
Bāprola|18|28.64,77.01
Kota Tinggi|367|1.74,103.90
Muadamiyat al-Sham|1558|33.46,36.20
Delano|79|35.77,-119.25
Colcapirhua|377|-17.39,-66.24
Universitäts- und Hansestadt Greifswald|1170|54.09,13.40
West Sacramento|79|38.58,-121.53
Wulingyuan|92|29.35,110.54
Malingshan|28|34.20,118.36
Yartsevo|822|55.06,32.70
Huntersville|347|35.41,-80.84
Pabbi|62|34.01,71.79
Krasnokamsk|326|58.08,55.76
Venkatagiri|177|13.96,79.58
Ergani|166|38.27,39.75
Perth Amboy|914|40.51,-74.27
Río Grande|1997|-53.79,-67.71
Cuxhaven|580|53.87,8.70
São Francisco do Sul|456|-26.24,-48.64
Ridder|839|50.35,83.52
Shiogama|298|38.32,141.03
Hualong|27|36.95,118.59
Wetzlar|469|50.56,8.50
Bau|707|1.42,110.15
Palapye|2008|-22.55,27.13
Tramandaí|217|-29.98,-50.13
Boadilla del Monte|89|40.41,-3.88
Ålesund|2047|62.47,6.15
Kahnūj|522|27.94,57.70
Utrera|444|37.19,-5.78
Dianbu|27|36.70,120.35
Ţūkh|263|30.35,31.20
Zabīd|423|14.20,43.32
Southaven|1332|34.99,-90.01
Brentwood|30|51.62,0.31
Niono|1135|14.25,-5.99
Imbituba|456|-28.24,-48.67
Dabhel|1629|20.41,72.88
Amora|1520|38.63,-9.12
Saint Peters|616|38.80,-90.63
Daxing|48|27.26,100.86
Terbanggi Besar|300|-4.88,105.22
Maiquetía|1582|10.59,-66.96
Puji|27|36.13,119.72
Downtown DC|440|38.89,-77.02
Caucagüito|757|10.49,-66.74
Pryluky|912|50.60,32.38
Lalian|11|31.82,72.80
Harrisonburg|644|38.45,-78.87
Corroios|1520|38.64,-9.15
Biswān|102|27.50,81.00
Peabody|466|42.53,-70.93
Lautoka|2048|-17.62,177.45
Thongwa|68|16.76,96.52
Qabula|11|30.18,73.07
Placentia|79|33.87,-117.87
Jaén|1155|-5.71,-78.81
Siruguppa|33|15.63,76.89
Kosi|102|27.79,77.44
Jette|319|50.87,4.33
Lenexa|719|38.95,-94.73
DeSoto|131|32.59,-96.86
Mollet del Vallès|182|41.54,2.21
Pursat|2049|12.54,103.92
Pir Mahal|11|30.77,72.43
Ciudad Bolivia|718|8.35,-70.57
Burlington|347|36.10,-79.44
Sironj|148|24.10,77.69
Nametil|404|-15.72,39.34
Menden|317|51.44,7.78
Montauban|582|44.02,1.35
Tomiya|298|38.39,140.89
South Hill|399|47.14,-122.27
Kyaiklat|1035|16.45,95.72
Tarhuna|1153|32.44,13.63
Charleville-Mézières|930|49.77,4.72
Albi|582|43.93,2.15
Campos do Jordão|14|-22.74,-45.59
Al ‘Azīzīyah|1328|32.53,13.02
Xingqiao|16|30.40,120.25
Jangaon|42|17.73,79.15
Esher|30|51.37,-0.37
Ivato|237|-18.80,47.48
Mithi|17|24.74,69.80
Daudnagar|183|25.03,84.40
Paraíso do Tocantins|864|-10.18,-48.87
Zalău|2050|47.20,23.05
Hannan|107|34.33,135.25
Elkhart|360|41.68,-85.98
Bergkamen|317|51.62,7.64
Kamifukuoka|243|35.87,139.51
Frechen|317|50.91,6.81
Óbidos|215|-1.92,-55.52
La Crosse|534|43.80,-91.24
Chagni|2051|10.96,36.50
Dandeli|33|15.27,74.62
Ramapuram|64|13.03,80.18
Welland|103|42.98,-79.25
Plottier|1051|-38.97,-68.23
Oak Park|113|41.89,-87.78
Mansoûra|1249|34.86,-1.34
Ponticelli|349|40.85,14.33
Noshiro|863|40.21,140.03
Songlingcun|49|40.29,118.27
Santo Estêvão|111|-12.43,-39.25
Tengréla|655|10.48,-6.41
Florissant|616|38.79,-90.32
Kalamansig|291|6.55,124.05
Fryazino|1027|55.96,38.05
Sammamish|399|47.64,-122.08
Dornbirn|2052|47.41,9.74
Yunshan|27|36.82,120.23
Maluñgun|291|6.28,125.28
Kakata|2053|6.53,-10.35
Kobryn|792|52.21,24.36
Matamoros|421|25.53,-103.23
Hervey Bay|105|-25.29,152.77
Cangandala|642|-9.78,16.43
Pula|2054|44.87,13.85
Dapeng|28|34.28,117.08
Victoria|1082|13.18,121.28
Sanzhuang|27|35.50,119.17
Shiraoka|243|36.02,139.66
Zarinsk|485|53.71,84.94
Inhumas|208|-16.36,-49.50
Sé|470|22.19,113.55
Matilda Estate|52|1.40,103.90
Tres Arroyos|514|-38.38,-60.28
Mudhol|33|16.33,75.28
Ban Talat Yai|1766|7.88,98.40
Erbaa|1444|40.67,36.57
Tavşanlı|1211|39.54,29.50
Arandas|219|20.71,-102.35
Albany|467|44.64,-123.11
Zhawa|75|37.21,79.63
Sandwīp|77|22.51,91.45
Antratsyt|716|48.12,39.09
Jitai|27|36.76,118.74
Ban Lak Song|58|13.69,100.40
Hoffman Estates|113|42.04,-88.08
Nyagan|877|62.14,65.39
Tiberias|1783|32.79,35.53
Sar-e Pul|2055|36.22,65.93
Ad Darwa|82|33.37,-7.54
Tarbes|582|43.23,0.07
Dobo|791|-5.76,134.23
Guaxupé|110|-21.31,-46.71
Fontenay-sous-Bois|141|48.85,2.48
Kimry|684|56.87,37.36
Mouscron|1160|50.74,3.21
Ar Riqqah|480|29.15,48.09
Ta Khmau|2056|11.48,104.95
Zizhuang|28|34.36,117.49
Parobé|217|-29.63,-50.83
Liangji|28|33.96,117.97
Chake Chake|2057|-5.25,39.77
Thodupuzha|369|9.89,76.72
Methuen|466|42.73,-71.19
Kirumba|905|-1.09,29.29
Thomazeau|264|18.65,-72.09
Kariya|209|34.75,134.39
Caetité|111|-14.07,-42.48
Glendora|79|34.14,-117.87
Lamía|1965|38.90,22.43
Sātkania|77|22.08,92.05
Jūrmala|2058|56.97,23.77
Mokolo|857|10.74,13.80
Huamantla|1723|19.31,-97.93
Ānwén|16|29.06,120.44
Izumi|511|32.08,130.37
Al Aaroui|556|35.01,-3.01
Dunstable|30|51.89,-0.52
Ciudad Piar|328|7.45,-63.32
Port Macquarie|51|-31.43,152.91
Nioro|1180|15.23,-9.59
Kepanjen|95|-8.13,112.57
San Severo|854|41.69,15.38
Dashahe|28|34.54,116.62
Roskilde|2041|55.64,12.08
Gjilan|2059|42.46,21.47
Usulután|2060|13.34,-88.44
Brookhaven|584|33.86,-84.34
Évry|141|48.63,2.44
Thị Trấn Phước Bửu|8|10.53,107.40
Duzhou|1|29.88,107.08
Corralillo|1002|22.98,-80.59
Levittown|31|40.73,-73.51
Meybod|612|32.25,54.02
Secondigliano|349|40.90,14.27
Sa'dah|2061|16.94,43.76
Palm Desert|79|33.72,-116.38
Zhongxin|48|26.62,101.27
Devakottai|64|9.95,78.82
Bad Homburg vor der Höhe|469|50.23,8.62
Porvoo|460|60.39,25.67
Arwal|183|25.24,84.67
Louveira|14|-23.09,-46.95
Willich|317|51.26,6.55
Puertollano|1252|38.69,-4.11
Ostuncalco|1225|14.87,-91.62
Weimiao|28|34.58,117.07
Joplin|616|37.08,-94.51
Blora|179|-6.97,111.42
Boundiali|655|9.52,-6.49
Mahdia|2062|35.50,11.06
São Gabriel da Cachoeira|135|-0.12,-67.09
Orhangazi|91|40.49,29.31
Baljurashi|1697|19.86,41.56
Enid|446|36.40,-97.88
Calvià|658|39.57,2.51
Palmas|156|-26.48,-51.99
Tiu Keng Leng|2029|22.30,114.25
Qishan|28|34.63,116.80
Lower Sackville|622|44.78,-63.68
Kāliyāganj|65|25.63,88.33
Nasīrābād|94|26.30,74.73
Mampong|118|7.06,-1.40
Léo|1302|11.10,-2.11
Saint John’s|2063|17.12,-61.84
Ijebu-Jesa|476|7.68,4.82
Wanguru|2064|-0.68,37.36
Vidnoye|1027|55.55,37.71
Qoryooley|1053|1.79,44.53
Bonita Springs|322|26.34,-81.78
São Lourenço|4|22.19,113.53
Kasba Tadla|1114|32.60,-6.27
Irondequoit|31|43.21,-77.58
Zepu|75|38.19,77.27
Yeonggwang|928|35.28,126.51
Caldwell|1039|43.66,-116.69
Segovia|876|40.95,-4.12
Minnetonka|697|44.91,-93.50
En Nedjma|390|35.65,-0.57
Mikkeli|2065|61.69,27.27
Bitonto|854|41.11,16.69
Liuquan|28|34.43,117.30
Futtsu|327|35.31,139.82
Morecambe|30|54.07,-2.86
Shahr-e Bābak|522|30.12,55.12
Pinellas Park|322|27.84,-82.70
Tagawa|194|33.63,130.80
Xanxerê|456|-26.88,-52.40
Ibiporã|156|-23.27,-51.05
Tijucas|456|-27.24,-48.63
Battle Creek|475|42.32,-85.18
Maha Sarakham|2066|16.18,103.30
Khagaul|183|25.58,85.05
Yeongam|928|34.80,126.70
Redhill|30|51.24,-0.17
Barinitas|718|8.76,-70.41
Tachilek|1200|20.45,99.88
Takāb|523|36.40,47.11
Mazara del Vallo|471|37.66,12.59
Emden|580|53.37,7.21
Welwyn Garden City|30|51.80,-0.21
Rurópolis|215|-4.10,-54.91
Cardona|345|14.49,121.23
Sado|393|38.02,138.36
Arganda|89|40.30,-3.44
Qiryat Motsqin|908|32.84,35.08
Miura|81|35.14,139.62
Agustín Codazzi|601|10.04,-73.24
Zhefang|48|24.27,98.28
Horsham|30|51.06,-0.33
Casa Grande|188|32.88,-111.76
Ksar Chellala|1231|35.21,2.32
Viana|343|-3.22,-45.00
The Villages|322|28.93,-81.96
Grand Island|606|40.93,-98.34
Sūsangerd|378|31.56,48.19
Changanācheri|369|9.44,76.54
Đố Sơn|116|20.71,106.79
Sanhui|1|30.08,106.59
Jendouba|2067|36.50,8.78
Grapevine|131|32.93,-97.08
Clamart|141|48.80,2.27
Tŭytepa|1194|41.03,69.36
Shorāpur|33|16.52,76.76
Neu-Ulm|213|48.39,10.01
Bol|2068|13.47,14.71
Stratford|1357|41.18,-73.13
Uriangato|197|20.14,-101.18
Quíbor|262|9.93,-69.62
Māndvi|45|22.83,69.35
El Nido|1082|11.19,119.40
Rajgangpur|267|22.20,84.58
Patiya|77|22.30,91.98
Kentwood|475|42.87,-85.64
Kangāvar|493|34.50,47.97
Morrinhos|208|-17.73,-49.10
Tarma|639|-11.42,-75.69
Nkowakowa|940|-23.89,30.29
Chautārā|226|27.78,85.71
Gopālganj|20|23.22,90.06
Tulun|491|54.57,100.58
Lingen|580|52.52,7.33
Samfya|1262|-11.36,29.56
Brejo da Madre de Deus|187|-8.15,-36.37
Sapé|383|-7.10,-35.23
Marseille 10|362|43.28,5.42
Venice|978|45.44,12.33
Ozar|13|20.09,73.93
Coronel Oviedo|2022|-25.45,-56.44
Balţīm|1181|31.56,31.09
Barreiro|1520|38.66,-9.07
Peranāmpattu|64|12.93,78.72
City of Milford (balance)|1357|41.22,-73.06
Dianzi|27|36.90,119.87
Gumlā|238|23.04,84.54
Châlons-en-Champagne|930|48.95,4.37
Teoloyucan|189|19.75,-99.18
Tigard|467|45.43,-122.77
East Hartford|1357|41.78,-72.61
Rāmnagar|571|29.39,79.13
Vazhakkala|369|10.01,76.33
Nichinan|710|31.60,131.37
Dartford|30|51.45,0.21
Siocon|320|7.71,122.14
Phra Nakhon|58|13.77,100.50
Kabbasin|145|36.43,37.57
Shujālpur|148|23.41,76.71
Apple Valley|697|44.73,-93.22
Plainfield|914|40.63,-74.41
Susono|396|35.17,138.91
Qulsary|893|46.95,54.02
Leesburg|644|39.12,-77.56
Erftstadt|317|50.81,6.79
Aïn Oulmene|998|35.92,5.30
Bejaâd|1114|32.77,-6.39
Kapchorwa|1563|1.40,34.45
Tirumangalam|64|9.82,77.98
Krujë|1178|41.51,19.79
Panlong|1|29.50,105.37
Sidlaghatta|33|13.39,77.86
Fuchū|274|34.39,132.51
El Bagre|147|7.60,-74.81
Miyako|892|39.65,141.94
Leopoldina|110|-21.53,-42.64
Parsippany|914|40.86,-74.43
Martin|1755|49.07,18.92
Musina|940|-22.35,30.04
Coral Gables|322|25.72,-80.27
Gangshang|28|34.52,118.12
Neubrück|317|51.13,6.64
Khurai|148|24.04,78.33
Kayna|905|-0.61,29.17
Comal|179|-6.91,109.53
Seydişehir|228|37.42,31.85
Guanshan|28|33.80,117.87
Ivanteyevka|1027|55.97,37.92
Puerto Berrío|147|6.49,-74.40
The Trails of Frisco|131|33.16,-96.87
Hilsa|183|25.32,85.28
Sidi Taibi|186|34.19,-6.68
Staines|30|51.43,-0.51
Hikari|961|33.95,131.95
Datong|1|28.60,106.67
Khalkhāl|699|37.62,48.53
Rampura Phul|191|30.28,75.24
Kot Mumin|11|32.19,73.03
Tadmur|402|34.56,38.28
Pom Prap Sattru Phai|58|13.76,100.51
The Hammocks|322|25.67,-80.44
Jesús Menéndez|1143|21.16,-76.48
Ţarīf Kalbā|1513|25.07,56.33
Bunawan|860|8.17,125.99
Ubauro|17|28.16,69.73
Gostivar|2069|41.80,20.91
Fatwa|183|25.51,85.31
Gombong|179|-7.61,109.51
Tūndla|102|27.21,78.24
Acayucan|670|17.95,-94.91
Żoliborz|178|52.27,20.99
Az̧ Z̧ulayl|395|32.12,36.28
Birkat as Sab‘|954|30.63,31.08
Royal Leamington Spa|30|52.29,-1.52
Mannārakkāt|369|10.99,76.46
Shuijiang|1|29.25,107.28
Tobias Barreto|455|-11.18,-38.00
Metpalle|42|18.85,78.63
Whangarei|2070|-35.73,174.32
Kosonsoy|430|41.25,71.55
Gurlan|1368|41.84,60.39
Cimitarra|518|6.31,-73.95
Babīlā|1558|33.47,36.33
Hà Đông|34|20.97,105.78
Buckeye|188|33.37,-112.58
Naya Gaon|191|30.78,76.79
Repalle|177|16.02,80.83
Hunsūr|33|12.30,76.29
Kyōtango|222|35.61,135.04
Teplice|1681|50.64,13.82
Vittoria|471|36.95,14.53
Donetsk|290|48.34,39.95
El‘ad|947|32.05,34.96
Tocumen|703|9.09,-79.38
Flagami|322|25.76,-80.32
Vigia|215|-0.86,-48.14
Phra Nakhon Si Ayutthaya|2071|14.35,100.58
Guanzhuang|27|36.26,119.19
Baijiantan|75|45.69,85.14
Barranqueras|891|-27.48,-58.94
Catalina Foothills|188|32.30,-110.92
Boende|2072|-0.28,20.88
Salo|1132|60.38,23.13
Legionowo|178|52.40,20.93
Yerba Buena|547|-26.81,-65.30
Narbonne|582|43.18,3.00
Lahr|497|48.34,7.87
Monte Alto|14|-21.26,-48.50
Padang Serai|552|5.51,100.55
Fuchūchō|274|34.57,133.24
Chinú|599|9.11,-75.40
Belleville|103|44.17,-77.38
Gelendzhik|357|44.58,38.07
Hinckley|30|52.54,-1.38
Yasu|796|35.10,136.02
Rajanpur|11|29.10,70.33
Mao|2073|14.12,15.31
Manaung|1228|18.85,93.73
Saint-Malo|1061|48.65,-2.01
Estância Velha|217|-29.65,-51.17
Sidikalang|119|2.75,98.31
Oshnavīyeh|523|37.04,45.10
Merzifon|1542|40.87,35.46
Phetchabun|2074|16.42,101.16
Lakewood|346|41.48,-81.80
Adenta|155|5.71,-0.15
Al Ḩusaynīyah|667|30.86,31.92
Yūki|946|36.30,139.88
Lytkarino|1027|55.58,37.91
Shanji|28|34.20,117.60
Sangkapura|95|-5.85,112.65
Suhum|1339|6.04,-0.45
Saint Croix|2075|17.73,-64.75
Nanjangūd|33|12.12,76.68
Lhünzhub|365|29.89,91.26
Skien|2076|59.21,9.61
Ōi|243|35.85,139.52
Jaru|546|-10.44,-62.47
Ibbenbueren|317|52.28,7.71
Vila-real|382|39.94,-0.10
Tolga|1139|34.72,5.38
Kingisepp|1689|59.38,28.61
Herning|909|56.14,8.98
Kizlyar|508|43.85,46.71
Passau|213|48.57,13.43
Abovyan|2077|40.27,44.63
Pèlèngana|1135|13.43,-6.22
El Negrito|1486|15.32,-87.70
Clacton-on-Sea|30|51.79,1.16
Gronau|317|52.21,7.02
Kawalu|114|-7.38,108.21
Zhob|201|31.34,69.45
Cumbernauld|489|55.95,-3.99
Khorramdarreh|767|36.21,49.20
Turbo|147|8.09,-76.73
Kavaklı|6|41.09,28.33
Deçan|1654|42.54,20.29
Laval|832|48.07,-0.77
Hyères|362|43.12,6.13
Kyaukse|270|21.61,96.14
Amahai|791|-3.34,128.92
Forbesganj|183|26.30,87.27
Cần Đước|1109|10.51,106.60
North La Crosse|534|43.85,-91.25
Burien|399|47.47,-122.35
Nithari|18|28.70,77.05
Ambatondrazaka|1952|-17.83,48.42
Tarnobrzeg|1169|50.57,21.68
Çarşamba|723|41.20,36.72
Tafo|118|6.73,-1.61
Tūyserkān|565|34.55,48.44
Hanyuan|12|32.83,106.25
Langenhagen|580|52.44,9.74
Gallarate|235|45.66,8.79
Nova Venécia|574|-18.71,-40.40
Havertown|198|39.98,-75.31
Vargem Grande Paulista|14|-23.60,-47.03
Arjona|344|10.25,-75.34
San Mateo|628|10.21,-67.42
Bindura|2078|-17.30,31.33
Schwerte|317|51.44,7.57
Taxco de Alarcón|462|18.56,-99.61
Matli|17|25.04,68.66
North Bay|103|46.32,-79.47
Tubod|419|8.06,123.79
Sunabeda|267|18.73,82.83
Gajraula|102|28.85,78.24
Yanghe|27|36.14,119.91
Logan|1107|41.74,-111.83
Kirkcaldy|489|56.12,-3.16
Khagrachhari|77|23.11,91.97
Ness Ziona|947|31.93,34.80
Ma'an|2079|30.20,35.73
Speyer|1080|49.32,8.43
Saint-Hyacinthe|173|45.63,-72.96
Mochudi|2080|-24.42,26.15
Jahanian|11|30.04,71.82
Modimolle|940|-24.70,28.40
Torbalı|100|38.18,27.34
Vīrapāndi|64|11.06,77.35
Sek’ot’a|627|12.63,39.03
Nanao|626|37.05,136.97
South Peabody|466|42.51,-70.95
Dāhānu|13|19.97,72.71
Rovigo|978|45.07,11.79
Asakura|194|33.41,130.72
Midori|749|36.44,139.28
Rasipuram|64|11.46,78.19
Al Khābūrah|1396|23.97,57.09
Saint-Gilles|319|50.83,4.34
La Calera|811|-32.79,-71.20
Sālūr|177|18.52,83.21
Chusovoy|326|58.29,57.81
Anju|659|39.62,125.66
Aliso Viejo|79|33.57,-117.73
Bletchley|30|51.99,-0.73
Harrisburg|198|40.27,-76.88
Galveston|131|29.30,-94.80
Bhabhua|183|25.04,83.61
Yeovil|30|50.94,-2.63
Keighley|30|53.87,-1.91
Mui Ne|979|10.93,108.28
Mellit|996|14.13,25.55
Macaúbas|111|-13.02,-42.70
Kasaoka|427|34.51,133.50
Kotka|1776|60.47,26.95
Poway|79|32.96,-117.04
Hodal|232|27.89,77.37
Edina|697|44.89,-93.35
Monapo|404|-14.92,40.30
Otradnyy|283|53.38,51.35
Minnetonka Mills|697|44.94,-93.44
Balayan|345|13.94,120.73
Déressia|1741|9.76,16.27
Katanawa|194|33.52,130.42
Zacapu|416|19.82,-101.79
Jihlava|2081|49.40,15.59
Fungurume|397|-10.62,26.32
Bhadrāchalam|42|17.67,80.89
Snezhinsk|272|56.08,60.75
Dunaújváros|1612|46.96,18.94
Nanjian|48|25.04,100.51
Uiju|900|40.20,124.53
Sfântu Gheorghe|2082|45.87,25.78
Pijijiapan|503|15.69,-93.21
Moyobamba|2083|-6.03,-76.97
Capivari|14|-23.00,-47.51
Heidenheim an der Brenz|497|48.68,10.15
Tateyama|327|34.98,139.87
Jatiroto|179|-7.88,111.12
Kibaigwa|408|-6.08,36.65
Chodov|282|50.04,14.50
Dogondoutchi|1765|13.64,4.03
Wiener Neustadt|2084|47.80,16.23
Naxi|2|28.77,105.36
Zhenxi|1|29.90,107.46
Bījār|784|35.87,47.61
Aonla|102|28.27,79.17
Ali Sabih|2085|11.16,42.71
Tirupparangunram|64|9.88,78.07
Andulo|773|-11.49,16.70
Samara|2086|11.79,41.01
LOHAS Park|696|22.29,114.27
Al-Hamdaniya|184|36.27,43.38
Shelādiz|801|37.03,43.78
Arashiyama|222|35.01,135.68
Aarsâl|2087|34.18,36.42
Ghazieh|1285|33.52,35.37
Hpa-An|2088|16.89,97.63
Putrajaya|2089|2.94,101.69
Sri Petaling|223|3.07,101.69
Taman Melati|223|3.22,101.72
Kuchai Lama|223|3.08,101.69
Tipitapa|330|12.20,-86.10
Juigalpa|2090|12.11,-85.37
Ciudad Sandino|330|12.16,-86.34
Rawalakot|426|33.86,73.76
Buni|62|36.27,72.26
Monsanto|2091|39.46,-8.71
‘Ayn al ‘Arab|145|36.89,38.35
Ko Samui|1429|9.54,99.94
Utengule|554|-8.90,33.33
Tukuyu|554|-9.25,33.65
Masumbwe|848|-3.63,32.18
Merelani|496|-3.56,36.98
Stonecrest|584|33.71,-84.13
Vinhomes Smart City|34|21.00,105.74
Vinhomes Times City|34|20.99,105.87
Tabas|612|33.60,56.92
Chatrā|238|24.21,84.87
Khagaria|183|25.50,86.47
Cabiao|607|15.25,120.85
Cerritos|79|33.86,-118.06
Dhāmpur|102|29.31,78.51
Rio Tinto|994|41.18,-8.56
Peine|580|52.32,10.24
Yongxin|1|28.97,106.53
Chahār Dangeh|41|35.60,51.31
Sayanogorsk|1215|53.10,91.41
Tarkwa|732|5.30,-1.99
Redford|475|42.38,-83.30
Marano di Napoli|349|40.90,14.19
Phalodi|94|27.13,72.37
San Luis de la Paz|197|21.30,-100.51
East Honolulu|780|21.29,-157.72
Doetinchem|1238|51.97,6.29
Troy|31|42.73,-73.69
Gangākher|13|18.97,76.75
Kanash|597|55.51,47.49
Pordenone|1140|45.96,12.66
Nettuno|130|41.46,12.66
Tsukubamirai|946|35.98,140.01
Kabba|611|7.83,6.08
Monchegorsk|804|67.94,32.87
Niksar|1444|40.59,36.95
Whitchurch-Stouffville|103|44.00,-79.32
Sardhana|102|29.15,77.61
Horishni Plavni|920|49.01,33.63
Zaranj|2092|30.96,61.86
Neunkirchen|1217|49.34,7.18
Brejo Santo|122|-7.49,-38.99
Nohar|94|29.18,74.77
Kameyama|869|34.85,136.45
Yeola|13|20.04,74.49
Östersund|2093|63.18,14.64
Mbuguni|496|-3.57,36.95
Zaječar|253|43.90,22.26
Kerkrade|1492|50.87,6.06
Changdian|28|34.78,116.58
Novovolynsk|1106|50.73,24.16
Bhaisa|42|19.11,77.96
Puławy|809|51.42,21.97
Lincoln|79|38.89,-121.29
Silkeborg|909|56.17,9.55
Chachoengsao|2094|13.69,101.07
Chilmāri|312|25.56,89.67
Ryōgoku|327|35.72,140.37
Downers Grove|113|41.81,-88.01
Ibiza|658|38.91,1.43
Perintalmanna|369|10.98,76.23
Letlhabile|746|-25.48,27.84
Rwamwanja Refugee Camp|1090|0.35,30.65
Azusa|79|34.13,-117.91
Altrincham|30|53.39,-2.35
Keskin|1205|39.67,33.61
Labuhan Deli|119|3.88,98.63
Moss|1731|59.43,10.66
Hadali|11|32.64,74.57
Xinglou|28|34.57,117.83
Perambalur|64|11.23,78.88
Wilson|347|35.72,-77.92
Yên Nghĩa|34|20.95,105.73
Carmen de Viboral|147|6.08,-75.34
Irákleio|457|38.05,23.77
Coelho Neto|343|-4.26,-43.01
Qaşr al Qarabūllī|246|32.75,13.71
Lydenburg|747|-25.10,30.44
Maych’ew|637|12.79,39.54
Carcassonne|582|43.22,2.35
Habaswein|1684|1.02,39.49
Monroe|760|32.51,-92.12
Bridgend|752|51.51,-3.58
Ogawa|129|34.97,136.97
Llanelli|752|51.68,-4.16
Morong|345|14.52,121.24
Willenhall|30|52.59,-2.06
Huancavelica|2095|-12.79,-74.97
Vratsa|2096|43.21,23.56
Parker|425|39.52,-104.76
Badūria|65|22.74,88.79
Mihe|27|36.62,118.53
Gudalur|64|11.52,76.48
Kizhake Chālakudi|369|10.30,76.34
Wodzisław Śląski|901|50.00,18.47
La Mirada|79|33.92,-118.01
Bad Oeynhausen|317|52.21,8.80
Maizhokunggar|365|29.84,91.73
Karapınar|228|37.72,33.55
Narkatiāganj|183|27.10,84.46
Apizaco|1723|19.41,-98.14
Redford DUPLICATE OF https://www.geonames.org/5006917/redford.html|475|42.39,-83.30
Hrazdan|2077|40.52,44.76
Ch’iko|680|6.58,38.33
Mpigi|185|0.23,32.31
Īstgāh-e Rāh Āhan-e Garmsār|1280|35.23,52.31
Leonberg|497|48.80,9.02
Mankweng|940|-23.88,29.71
Peddāpuram|177|17.08,82.14
Acireale|471|37.61,15.17
Angoulême|963|45.65,0.15
Mumbwa|899|-14.98,27.06
Kikuchi|420|32.98,130.82
Majalgaon|13|19.16,76.21
Daund|13|18.47,74.58
Minot|1518|48.23,-101.30
São Bento do Una|187|-8.52,-36.44
Bonoua|1433|5.27,-3.60
Nageswari|312|25.97,89.69
Aloha|467|45.49,-122.87
Batouri|1406|4.43,14.37
Ficksburg|539|-28.87,27.88
Shuanghe|1|29.32,105.57
Uzgen|835|40.77,73.30
Skarżysko-Kamienna|1190|51.11,20.87
Jobabo|1143|20.91,-77.28
Mut|558|36.64,33.44
Prudentópolis|156|-25.21,-50.98
Guangshun|1|29.37,105.53
La Estrella|147|6.16,-75.64
Satka|272|55.04,59.05
Xebat|193|36.28,43.67
Lusambo|1667|-4.98,23.44
Frenda|1231|35.07,1.05
Cha-am|2097|12.80,99.97
Koupéla|1640|12.18,-0.35
An Nabk|1558|34.02,36.73
Gabú|2098|12.28,-14.22
Wolmaransstad|746|-27.20,25.98
Gaoliang|1|30.82,108.30
Sorokyne|716|48.29,39.73
Saginaw|475|43.42,-83.95
Bedford|131|32.84,-97.14
Rancho Santa Margarita|79|33.64,-117.60
Sillanwali|11|31.83,72.54
Ruzayevka|842|54.06,44.95
Kapadvanj|45|23.02,73.07
Edenvale|26|-26.14,28.15
Cypress|79|33.82,-118.04
Grangwav|264|18.43,-72.77
Tump|201|26.10,62.37
Libertador General San Martín|980|-23.81,-64.79
eSikhaleni|87|-28.87,31.90
Dongcheng|97|19.71,109.46
Murray|1107|40.67,-111.89
Ouangolodougou|655|9.97,-5.15
Jinjiang|127|28.40,116.90
Hof|213|50.31,11.91
Pobé|2099|6.98,2.66
Annecy|572|45.91,6.13
Campobasso|2100|41.56,14.67
Lashibi|155|5.68,-0.04
Gao’an|1|30.29,107.46
Salekhard|1569|66.53,66.61
Bentong Town|548|3.52,101.91
Kotputli|94|27.70,76.20
Whanganui|1679|-39.93,175.05
Qayroqqum|934|40.27,69.80
Liloan|333|10.40,124.00
Alytus|2101|54.40,24.04
Emiliano Zapata|805|18.84,-99.18
Dyāne|13|20.57,74.53
Villarrica|1034|-39.29,-72.23
Bail-Hongal|33|15.81,74.86
Copacabana|147|6.35,-75.51
Paghmān|69|34.59,68.95
Teluk Panglima Garang|380|2.91,101.47
Cuyahoga Falls|346|41.13,-81.48
Coeur d'Alene|1039|47.68,-116.78
Bloomfield|914|40.81,-74.19
Gampengrejo|95|-7.76,112.03
Luwero|185|0.85,32.47
Biaora|148|23.92,76.91
Poprad|1738|49.06,20.30
Samaniego|728|1.34,-77.60
Yamaga|420|33.02,130.69
Kleve|317|51.79,6.14
Naugachhia|183|25.39,87.10
Thị Trấn Ngải Giao|8|10.65,107.25
Trstenik|253|43.62,21.00
Skierniewice|478|51.95,20.16
Port of Spain|2102|10.67,-61.52
Soloma|1764|15.66,-91.43
Alto Molocue|781|-15.64,37.69
Iranduba|135|-3.28,-60.19
Kānūru|177|16.50,80.69
Jiawang Zhen|28|34.42,117.47
Sungai Siput|410|4.39,101.19
Pajok|2103|3.87,32.48
Pak Chong|1467|14.71,101.42
Rowland Heights|79|33.98,-117.91
Verkhnyaya Salda|216|58.05,60.55
Covina|79|34.09,-117.89
Kampen|1333|52.55,5.91
Khān Shaykhūn|1453|35.44,36.65
Valladolid|273|20.69,-88.20
Suwa|751|36.04,138.11
Stillwater|446|36.12,-97.06
Sh'īarīah|964|12.44,25.58
Eltham|30|51.45,0.05
T’aebaek|814|37.18,128.99
Pejë|2104|42.66,20.29
Dehu Road|13|18.68,73.73
Gatak|179|-7.59,110.70
Puryŏng-ŭp|830|42.06,129.70
Tanjung Balai|1062|1.00,103.42
Viedma|1647|-40.82,-63.00
Impfondo|2105|1.62,18.06
Santiago|217|-29.19,-54.87
Dollard-Des Ormeaux|173|45.49,-73.82
Haiyang|25|29.79,118.18
Osinniki|537|53.60,87.33
Valle Hermoso|516|25.67,-97.81
Niagara Falls|31|43.09,-79.06
Novyy Turtkul’|816|41.55,61.02
Nsawam|1339|5.81,-0.35
Singaparna|114|-7.35,108.11
Niah|707|3.86,113.72
Omitama|946|36.25,140.38
São Gonçalo do Amarante|122|-3.61,-38.97
Collierville|441|35.04,-89.66
Brandon|413|49.85,-99.95
Summerville|1379|33.02,-80.18
Chahārbāgh|225|35.84,50.85
Chikugo|194|33.21,130.49
Pipariā|148|22.76,78.35
Ravensburg|497|47.78,9.61
South Benfleet|30|51.55,0.56
Barpeta|334|26.32,91.01
Cornwall|103|45.02,-74.73
Královské Vinohrady|282|50.07,14.44
Aïn Fakroun|1536|35.97,6.87
Sheboygan|534|43.75,-87.71
Fujiyoshida|1196|35.44,138.80
Ena|708|35.45,137.38
Jales|14|-20.27,-50.55
Kolokani|1439|13.57,-8.03
Middletown|346|39.52,-84.40
Aspen Hill|517|39.08,-77.07
El Empalme|109|-1.04,-79.64
Gupi|28|34.11,117.88
San Pedro|421|25.76,-102.98
Tucano|111|-10.96,-38.79
Takahama|129|34.92,136.98
Dunwoody|584|33.95,-84.33
Verrettes|957|19.05,-72.47
Xinhe|28|34.19,117.99
Amboasary|1841|-25.03,46.38
Elmshorn|995|53.75,9.66
Scafati|349|40.76,14.54
‘Afrīn|145|36.51,36.87
Megion|877|61.03,76.11
Talinding|803|13.43,-16.67
San Juan de los Lagos|219|21.25,-102.33
Garmsār|1280|35.22,52.34
Weert|1492|51.25,5.71
Tonami|693|36.62,136.94
Zongo|1172|4.34,18.59
Gooty|177|15.12,77.64
Kyaikto|657|17.31,97.01
Banbury|30|52.06,-1.34
Tamlūk|65|22.30,87.93
Consolacion|333|10.38,123.96
Huntington|2106|38.42,-82.45
Karviná|917|49.85,18.54
Rivoli|372|45.07,7.51
Martaban|657|16.53,97.62
Plato|594|9.79,-74.78
Hitachi-ota|946|36.55,140.53
Maricopa|188|33.06,-112.05
Vengara|369|11.05,75.98
Ningdong|40|38.16,106.59
Xianfeng|1|29.21,106.30
Izunokuni|396|35.04,138.95
Trollhättan|500|58.28,12.29
Nushki|201|29.55,66.02
Nova Andradina|351|-22.23,-53.34
Aquidauana|351|-20.47,-55.79
São Joaquim da Barra|14|-20.58,-47.85
Kurayoshi|1197|35.43,133.82
Gyzylarbat|1666|38.98,56.28
Bandar Sri Damansara|380|3.19,101.61
Ami|946|36.03,140.20
Torzhok|684|57.04,34.96
Vigan|1261|17.57,120.39
Roswell|532|33.39,-104.52
Cwmbran|752|51.65,-3.02
Inabanga|333|10.03,124.07
Panchagarh|312|26.33,88.56
Nyaung-U|270|21.20,94.91
Bornheim|317|50.76,6.99
Nomimachi|626|36.41,136.48
Jaisingpur|13|16.78,74.55
Cedar Hill|131|32.59,-96.96
Tororo|1563|0.69,34.18
Norala|291|6.52,124.66
Nangal|191|31.39,76.38
East Brunswick|914|40.43,-74.42
Gaoliu|28|34.32,118.52
Kikugawa|396|34.70,138.12
Jasdan|45|22.04,71.21
Godda|238|24.83,87.21
Al Badā’i‘ al Wusţá|415|25.99,43.74
East Lansing|475|42.74,-84.48
Liutuan|27|36.93,119.38
Kawkareik|2088|16.56,98.24
Bikramganj|183|25.21,84.26
Morār|148|26.23,78.22
Tafí Viejo|547|-26.73,-65.26
Baião|215|-2.79,-49.67
Gosen|393|37.73,139.17
Sombor|1108|45.77,19.11
Sanmu|327|35.63,140.42
Mahalapye|2008|-23.10,26.81
Woerden|743|52.09,4.88
Jhajjar|232|28.61,76.66
Pacajá|215|-3.84,-50.64
Guemar|1207|33.49,6.80
Rāmnagar|183|27.16,84.32
Cojutepeque|2107|13.72,-88.93
Slonim|759|53.09,25.32
Asadābād|2108|34.87,71.15
Sittard|1492|51.00,5.87
Tovar|879|8.33,-71.75
Nihtaur|102|29.32,78.39
Apopka|322|28.68,-81.51
Banyumas|179|-7.51,109.29
Da’an|1|29.38,106.01
Kainan|745|34.15,135.21
Baracoa|937|20.35,-74.50
Kokkola|2109|63.84,23.13
Molo|526|-0.25,35.73
Nihammatsu|81|35.37,139.39
Etterbeek|319|50.83,4.39
Businga|1811|3.34,20.89
Bangued|938|17.61,120.64
Chenlou|28|34.39,118.05
Kutno|478|52.23,19.36
Kuybyshev|192|55.45,78.32
Uttar Char Fasson|214|22.23,90.71
Genet|638|9.07,38.50
Mao|2110|19.55,-71.08
Asunción Mita|1364|14.33,-89.71
Araci|111|-11.33,-38.97
Pameungpeuk|114|-7.02,107.60
Mahnar Bazar|183|25.61,85.48
Vite|13|17.27,74.54
Dome|155|5.65,-0.24
Wheaton|517|39.04,-77.06
Shtip|2111|41.75,22.20
Kara-Balta|1837|42.81,73.85
Bondy|141|48.90,2.49
Mishawaka|360|41.66,-86.16
Berastagi|119|3.19,98.51
Titao|1483|13.77,-2.07
Banting|380|2.81,101.50
Qing’an|28|33.97,117.88
Qillīn|1181|31.05,30.85
Morden|30|51.40,-0.20
Doropo|1014|9.81,-3.35
Vsevolozhsk|1689|60.02,30.67
Xánthi|2034|41.13,24.89
Saipan|2112|15.21,145.75
Bājil|423|15.06,43.29
Kefamenanu|619|-9.45,124.48
Ust’-Kut|491|56.80,105.79
Palpalá|980|-24.26,-65.21
Bayombong|1274|16.48,121.15
Shiyan|1|30.08,107.17
Wakasugi|194|33.61,130.53
Portage|475|42.20,-85.58
Mīt Salsīl|492|31.17,31.80
Fylí|457|38.10,23.67
Buduran|95|-7.43,112.72
Catu|111|-12.35,-38.38
Alaşehir|1023|38.35,28.52
Dalu|1|29.73,106.22
Leticia|2113|-4.21,-69.94
Puerto Francisco de Orellana|2114|-0.45,-77.00
Gumia|238|23.80,85.83
Gabrovo|2115|42.87,25.32
West Orange|914|40.80,-74.24
Ōamishirasato|327|35.51,140.35
Concepción|2116|-23.40,-57.43
McLean|644|38.93,-77.18
Avellino|349|40.91,14.79
Centenario|1051|-38.83,-68.13
Kyaikkami|657|16.08,97.56
Tevragh Zeina|1986|18.10,-15.99
Qianliu|48|22.90,100.20
Sonaguera|1557|15.63,-86.33
Palmira|894|7.84,-72.23
Le Blanc-Mesnil|141|48.94,2.46
Weiji|28|34.03,117.95
Wangfen|27|36.55,118.38
Bābolsar|985|36.70,52.65
Villejuif|141|48.79,2.36
Soest|317|51.58,8.11
Bayburt|2117|40.26,40.22
Bocaiúva|110|-17.11,-43.81
Colonia del Sol|1003|22.91,-109.93
Santa Ana Chiautempan|1723|19.31,-98.19
Kanye|2118|-24.97,25.33
Kibuye|1256|-2.06,29.35
Maracaju|351|-21.61,-55.17
Parbatipur|312|25.66,88.93
Jielong|1|29.25,106.78
Paris 07 Palais-Bourbon|141|48.86,2.32
Shināş|1396|24.74,56.47
Iwakura|129|35.28,136.87
Takua Pa|2119|8.87,98.34
Hennef (Sieg)|317|50.78,7.28
Santangpu|92|27.41,111.99
Hadero|1199|7.20,37.67
Tunduru|904|-11.07,37.35
Quimistán|2120|15.35,-88.41
Conceição do Araguaia|215|-8.26,-49.27
Vagharshapat|2121|40.17,44.29
Newark|346|40.06,-82.40
Īṭahari̇̄|1018|26.66,87.27
Tānālūr|369|10.95,75.91
Nanto-shi|693|36.57,136.91
Nanto|693|36.51,136.89
Iriba|2122|15.12,22.25
Ramat HaSharon|665|32.15,34.84
Nkawkaw|1339|6.55,-0.76
Phú Khương|1109|11.28,106.13
Nguékhokh|851|14.51,-17.00
Ceres|79|37.59,-120.96
Shuangfu|1|29.41,106.27
El Carmen de Bolívar|344|9.72,-75.12
Karmi’el|1783|32.91,35.30
Barras|363|-4.24,-42.29
Banyo|1031|6.75,11.82
Bhīnmāl|94|25.00,72.27
Sadasivpet|42|17.62,77.95
Kazanlak|1496|42.62,25.40
Takeo|1048|33.19,130.02
Tomioka|749|36.25,138.90
Rastatt|497|48.86,8.21
Damxung|365|30.48,91.11
Long Eaton|30|52.90,-1.27
Bakhtiarpur|183|25.46,85.53
Alexandria|760|31.31,-92.45
Baizi|1|30.09,105.71
Mladá Boleslav|1854|50.41,14.90
Chesterfield|616|38.66,-90.58
Moyale|2123|3.53,39.06
Jalandhar Cantonment|191|31.29,75.62
Cornélio Procópio|156|-23.18,-50.65
Athani|33|16.73,75.06
Ratnapura|2124|6.69,80.40
Tierra Blanca|670|18.45,-96.36
Aībak|2125|36.26,68.02
Barnstable|466|41.70,-70.30
Warud|13|21.47,78.27
Erkrath|317|51.22,6.91
Wānkāner|45|22.61,70.94
Salina|719|38.84,-97.61
Lawrence|360|39.84,-86.03
Yuexi|1|30.91,108.16
Werota|627|11.92,37.70
Ol Kalou|1950|-0.27,36.38
Inverness|489|57.48,-4.22
Durham|30|54.78,-1.58
Bruchsal|497|49.12,8.60
Krosno|1169|49.69,21.77
Monte Santo|111|-10.44,-39.33
Luwuk|731|-0.95,122.79
Lecherías|386|10.19,-64.69
Churāchāndpur|926|24.33,93.67
Shima|869|34.33,136.83
Narathiwat|2126|6.43,101.82
Nichelino|372|45.00,7.65
Diamniadio|115|14.72,-17.18
Donggang|35|22.47,120.45
Sungai Raya|445|0.70,108.90
Saonré|121|12.28,-1.58
Bilhorod-Dnistrovskyi|350|46.19,30.35
Sufālat Samā’il|1759|23.32,58.02
Tremembé|14|-22.96,-45.55
Bel Air South|517|39.51,-76.32
Dūngarpur|94|23.84,73.71
Paoua|2127|7.24,16.44
Diamantina|110|-18.25,-43.60
Chhaya|45|21.63,69.63
Pearl City|780|21.40,-157.98
Monte Carmelo|110|-18.72,-47.50
Higashine|1006|38.44,140.40
Kurganinsk|357|44.88,40.59
Hørsholm|285|55.88,12.50
Raduzhny|877|62.10,77.47
Euclid|346|41.59,-81.53
Greve Strand|2041|55.58,12.30
Bireun|953|5.20,96.70
Dumka|238|24.27,87.25
Queimadas|383|-7.36,-35.90
Cuijiaji|27|36.63,119.71
Merouana|896|35.63,5.91
São Benedito|122|-4.05,-40.87
Ishigaki|852|24.34,124.16
Roseville|475|42.50,-82.94
Jieshi|1|29.39,106.61
Balung|95|-7.73,113.92
San Lorenzo|793|-28.13,-58.77
Singen|497|47.76,8.84
Texas City|131|29.38,-94.90
Ouidah|737|6.36,2.09
Wauwatosa|534|43.05,-88.01
Ono|209|34.85,134.93
Mtsensk|872|53.28,36.58
Gādarwāra|148|22.92,78.78
Kibre Mengist|638|5.88,38.98
Yumbe|1237|3.47,31.25
Sidi Bouzid|2128|35.04,9.48
Āzādshahr|1016|37.09,55.17
Badulla|2129|6.98,81.06
Bedong|552|5.73,100.51
Grasse|362|43.66,6.93
Centenario|853|-9.52,-77.53
Heerhugowaard|418|52.67,4.85
Aného|139|6.23,1.59
Suluova|1542|40.83,35.65
Pithorāgarh|571|29.58,80.21
Damoujia|27|36.54,119.81
Ballia|183|25.42,86.31
Bihtā|183|25.56,84.87
Colomba|1225|14.71,-91.73
Civitavecchia|130|42.09,11.80
Belaya Kalitva|290|48.18,40.78
Florin|79|38.50,-121.41
Atraulī|102|28.03,78.29
Jerada|556|34.31,-2.16
Rūdsar|513|37.14,50.29
Shakiso|638|5.76,38.91
Injibara|627|11.00,36.92
Walajapet|64|12.93,79.37
Dülmen|317|51.83,7.28
Alajuela|2130|10.02,-84.21
Masbate|1203|12.37,123.62
Aznā|824|33.46,49.46
Settimo Torinese|372|45.14,7.77
Poso|731|-1.40,120.75
Koraput|267|18.81,82.71
Twin Falls|1039|42.56,-114.46
Yŏch’im-dong|1126|40.36,126.66
Shelekhov|491|52.22,104.10
Umarkhed|13|19.60,77.69
Altos|363|-5.04,-42.46
San Pedro|514|-33.68,-59.67
Glenview|113|42.07,-87.79
Montana|2131|43.41,23.22
Mairinque|14|-23.55,-47.18
Frankenthal|1080|49.53,8.35
Ucu Seles|1134|-11.41,14.31
Northwich|30|53.26,-2.52
Aïn Sefra|1905|32.75,-0.58
Gryazi|585|52.50,39.94
Al Hasaheisa|815|14.75,33.30
East Providence|1195|41.81,-71.37
Upper Hutt|740|-41.14,175.05
Santana do Ipanema|311|-9.38,-37.25
Upper Bicutan|93|14.50,121.05
Osório|217|-29.89,-50.27
Kunnamangalam|369|11.30,75.88
Herzogenrath|317|50.87,6.09
Cutral-Có|1051|-38.93,-69.23
Palm Springs|79|33.83,-116.55
São Francisco de Itabapoana|43|-21.30,-40.96
Dębica|1169|50.05,21.41
Atalaia|311|-9.50,-36.02
Şebin Karahisar|1474|40.29,38.42
Perth|489|56.40,-3.43
Nagykanizsa|1937|46.45,16.99
Cono Norte|278|-16.32,-71.58
Lota|1078|-37.09,-73.16
San Luis Obispo|79|35.28,-120.66
Sevran|141|48.94,2.53
Kifisiá|457|38.07,23.81
Shunhe|28|34.84,116.56
Jodhpur|45|21.90,70.03
Alangad|369|10.10,76.29
Alengād|369|10.12,76.30
Candaba|607|15.10,120.83
Sri Aman|707|1.25,111.45
Ouenza|1182|35.95,8.13
Matsulu|747|-25.52,31.36
Rijswijk|364|52.04,4.33
Pran Buri|1469|12.38,99.90
Shchuchinsk|1344|52.94,70.19
Chabahar|542|25.29,60.64
São José de Mipibu|358|-6.07,-35.24
Ursus|178|52.20,20.88
Gongqingcheng|127|29.25,115.81
Nysa|1458|50.47,17.33
Hekou|28|34.58,116.81
Watsa|984|3.04,29.54
Castres|582|43.61,2.24
Starogard Gdański|605|53.96,18.53
Mozhga|472|56.45,52.22
Punalūr|369|9.02,76.92
Chalon-sur-Saône|1305|46.78,4.85
Ar Rumaythah|1337|31.53,45.20
Lokossa|2132|6.64,1.72
Vikramasingapuram|64|8.71,77.39
Bria|2133|6.54,21.99
Tire|100|38.09,27.74
Okhtyrka|982|50.31,34.89
Hanwang|28|34.19,117.08
Diaoyucheng|1|30.00,106.27
Rwamagana|1619|-1.95,30.43
Degeh Bur|608|8.22,43.56
Sawara|327|35.88,140.50
Kafr al Baţţīkh|867|31.40,31.74
Marseille 04|362|43.30,5.40
Abu Jibeha|1702|11.46,31.23
Vattiyūrkāvu|369|8.52,76.99
Padrauna|102|26.90,83.98
Marine Parade|52|1.30,103.91
Karanganom|179|-7.65,110.62
Ambāh|148|26.70,78.23
Nga Sơn|371|20.01,105.97
Florida|123|3.32,-76.23
Changsha|1|31.00,108.30
Jovellanos|1361|22.80,-81.19
Dzerzhinsky|1027|55.63,37.86
Lancaster|30|54.05,-2.80
Santa Ana|607|15.10,120.77
Umeki|511|31.67,130.38
Jatoi Shimali|11|29.52,70.84
Viterbo|130|42.42,12.11
Mata de São João|111|-12.53,-38.30
Komalapuram|369|9.54,76.34
Kongtan|2|29.14,104.67
Sidrolândia|351|-20.93,-54.96
Mandeville|2134|18.04,-77.51
Affery|1405|6.32,-3.95
Country Club|322|25.95,-80.32
Battipaglia|349|40.61,14.98
Hedensted|909|55.77,9.70
Barberena|2135|14.31,-90.36
Gwynn Oak|517|39.33,-76.69
Tsiroanomandidy|2136|-18.77,46.05
Rho|235|45.53,9.04
Jawhar|2137|2.78,45.50
Ṣowme‘eh Sarā|513|37.30,49.32
Pyapon|1035|16.29,95.68
Mattanur|369|11.93,75.57
Qiryat Bialik|908|32.83,35.09
Nawá|1630|32.89,36.04
San Marcos|1662|14.96,-91.79
Thị Trấn Đầm Hà|948|21.35,107.60
Arras|1029|50.29,2.78
Sanremo|519|43.82,7.78
Harpanahalli|33|14.79,75.99
Kulu|228|39.10,33.08
Bolobo|1864|-2.16,16.23
Aga|492|30.94,31.29
Boulogne-sur-Mer|1029|50.72,1.61
Cabreúva|14|-23.31,-47.13
Kendrāparha|267|20.50,86.42
Shido|689|34.32,134.17
Lörrach|497|47.61,7.66
Sipe Sipe|377|-17.45,-66.36
Tipton|30|52.53,-2.07
Beryozovsky|216|56.91,60.80
El Hamma|1568|33.89,9.80
Kyela|554|-9.58,33.85
Ilaro|422|6.89,3.01
Inashiki|946|35.96,140.32
Zaafarana|1131|29.11,32.66
Amursk|494|50.23,136.90
Santurtzi|790|43.33,-3.03
Takashima|796|35.41,136.02
Tlapa de Comonfort|462|17.55,-98.58
Tighri|18|28.51,77.24
Tizimín|273|21.14,-88.15
Kilmarnock|489|55.61,-4.50
Khemis el Khechna|1999|36.65,3.33
At Tall al Kabīr|667|30.54,31.79
Pallikal|369|11.14,75.93
Madison|1110|34.70,-86.75
Jeffersonville|360|38.28,-85.74
Vitina|2059|42.32,21.36
Chioggia|978|45.22,12.28
San Jacinto|79|33.78,-116.96
Albstadt|497|48.22,9.03
Chelles|141|48.88,2.59
Järvenpää|460|60.47,25.09
Sunlou|28|34.67,116.58
Cagnes-sur-Mer|362|43.66,7.15
Selu|13|19.46,76.44
Numata|749|36.63,139.05
Qabqa|120|36.28,100.61
Kotli|426|33.52,73.90
Mentor|346|41.67,-81.34
Agrínio|1273|38.62,21.41
Saint-Herblain|832|47.21,-1.65
Campo Maior|363|-4.83,-42.17
Hokuto|1196|35.83,138.40
Lábrea|135|-7.26,-64.80
Medak|42|18.05,78.26
Poções|111|-14.53,-40.37
Eṭ Ṭaiyiba|947|32.27,35.01
Kyustendil|2138|42.28,22.69
Manakara|2139|-22.15,48.01
Charleston|2106|38.35,-81.63
Al Jubayhah|251|32.01,35.90
Mansfield|346|40.76,-82.52
Patancheru|42|17.53,78.26
Wejherowo|605|54.61,18.24
Nova Mutum|495|-13.83,-56.08
Hattiesburg|1332|31.33,-89.29
João Pinheiro|110|-17.74,-46.17
Debark’|627|13.16,37.90
Singkil|953|2.29,97.79
Nanpeng|1|29.33,106.65
Livny|872|52.42,37.60
Chhatarpur|18|28.50,77.18
Draper|1107|40.52,-111.86
Dondaicha|13|21.32,74.57
Jāmner|13|20.81,75.78
Yuqunweng|75|43.87,81.62
Middletown|1357|41.56,-72.65
Nakama|194|33.82,130.71
Oberursel|469|50.21,8.58
Stepnogorsk|1344|52.35,71.88
Chefchaouen|309|35.17,-5.26
São Domingos de Rana|579|38.70,-9.34
Wylie|131|33.02,-96.54
São Mateus do Sul|156|-25.87,-50.38
Burla|267|21.51,83.87
Shaji|28|33.90,118.13
Porur|64|13.04,80.16
Columbus|360|39.20,-85.92
Kuils River|61|-33.94,18.71
Nantong|1|28.94,106.88
Nellikkuppam|64|11.78,79.67
Surin|2140|14.88,103.49
Nankoku|817|33.57,133.65
Padra|45|22.24,73.08
Mrirt|1114|33.16,-5.57
Kawardha|315|22.01,81.23
Muara Teweh|845|-0.95,114.90
Gulāothi|102|28.59,77.79
Joda|267|22.02,85.42
Garoua Boulaï|1406|5.88,14.55
Gotha|1099|50.95,10.70
Smyrna|441|35.98,-86.52
Lambaréné|2141|-0.70,10.24
Pardés H̱anna Karkur|908|32.47,34.98
Phetchaburi|2097|13.11,99.94
Hejing|75|42.31,86.39
Figueira da Foz|1391|40.15,-8.86
Kurchatov|650|51.65,35.69
Charlottesville|644|38.03,-78.48
Panauti|226|27.58,85.52
Mohale's Hoek|2142|-30.15,27.48
Langford|459|48.45,-123.50
Maku|523|39.29,44.46
Makū|1278|27.85,52.42
Lecco|235|45.86,9.40
Medianeira|156|-25.30,-54.09
Tômbua|989|-15.80,11.84
Erdemli|558|36.60,34.31
Bassila|1653|9.01,1.67
Chomutov|1681|50.46,13.42
Guajará Mirim|546|-10.78,-65.34
Seohāra|102|29.21,78.59
Lukula|1667|-3.87,23.88
Warora|13|20.23,79.00
Douai|1029|50.37,3.08
Lucaya|2143|26.53,-78.67
Collegno|372|45.08,7.57
Twante|68|16.71,95.93
Dori|1946|14.03,-0.03
Sena Madureira|687|-9.06,-68.67
Corato|854|41.15,16.41
Chebarkul’|272|54.98,60.37
Dumfries|489|55.07,-3.61
Sarakhs|132|36.54,61.16
Blainville|173|45.67,-73.88
Middelburg|2144|51.50,3.61
Augusto Corrêa|215|-1.02,-46.63
Tây Mỗ|34|21.00,105.75
Mānvi|33|15.99,77.05
Sanjiao|1|29.49,105.87
Santa Cruz do Rio Pardo|14|-22.90,-49.63
Chacabuco|514|-34.64,-60.47
Ciechanów|178|52.88,20.62
Melle|580|52.20,8.34
Kipamba|1159|-8.21,26.42
Kurseong|65|26.88,88.28
Sardasht|523|36.16,45.48
Emmeloord|1243|52.71,5.75
Lacey|399|47.03,-122.82
Sankeshu|67|26.56,108.07
Quva|880|40.52,72.07
Manglaur|571|29.79,77.88
Noboribetsu|154|42.45,141.18
Makakilo / Kapolei / Honokai Hale|780|21.34,-158.10
Figueres|182|42.27,2.96
Děčín|1681|50.78,14.21
Littleton|425|39.61,-105.02
Nilambūr|369|11.27,76.23
Bünde|317|52.20,8.59
Esplugues de Llobregat|182|41.38,2.09
Mangshi|48|24.45,98.57
Alsdorf|317|50.88,6.16
Nadym|1569|65.53,72.52
Capão Bonito|14|-24.01,-48.35
Chum Phae|1546|16.54,102.10
Lumiar|579|38.77,-9.16
Staryy Malgobek|1283|43.54,44.60
Ganj Dundwāra|102|27.73,78.94
Boca Chica|434|18.45,-69.60
Barranca|1214|-10.75,-77.77
Böblingen|497|48.68,9.01
Banstead|30|51.32,-0.21
Nānpāra|102|27.86,81.50
Beavercreek|346|39.71,-84.06
Komoro|751|36.32,138.43
Kitakata|769|37.65,139.87
Douéra|126|36.67,2.94
Biantang|28|34.42,117.65
Ayr|489|55.46,-4.63
Curup|717|-3.47,102.52
Kibungo|1619|-2.16,30.54
Sadao|1193|6.64,100.42
Paderno Dugnano|235|45.57,9.16
Umluj|452|25.02,37.27
Puerto Tejada|847|3.23,-76.42
Jablonec nad Nisou|1602|50.72,15.17
Khordha|267|20.18,85.62
Bom Conselho|187|-9.17,-36.68
São Lourenço|110|-22.12,-45.05
Batu Gajah|410|4.47,101.04
Noveleta|345|14.43,120.88
Atarra|102|25.29,80.57
Baitao|1|29.55,107.49
San Gil|518|6.56,-73.14
Timbaúba|187|-7.51,-35.32
Épinay-sur-Seine|141|48.95,2.32
Kannapolis|347|35.49,-80.62
Mislata|382|39.48,-0.42
Neath|752|51.66,-3.80
Rheda-Wiedenbrück|317|51.85,8.30
Limache|811|-33.01,-71.26
União|363|-4.59,-42.86
Pechora|1015|65.15,57.22
Casimiro de Abreu|43|-22.48,-42.20
Himora|2145|14.30,36.61
Timbó|456|-26.82,-49.27
Myrnohrad|354|48.31,37.27
Shijiao|1|28.92,106.76
King's Lynn|30|52.75,0.40
Jacobo Hunter|278|-16.44,-71.55
Penco|1078|-36.74,-73.00
Agogo|118|6.80,-1.08
Borgerhout|563|51.21,4.44
Hokuto|154|41.82,140.63
Barbigha|183|25.22,85.73
Winchester|30|51.07,-1.32
Pogradec|1978|40.90,20.65
Merta|94|26.65,74.03
Jammalamadugu|177|14.85,78.38
Asamankese|1339|5.86,-0.66
Banī ‘Ubayd|911|27.95,30.78
Garhwa|238|24.16,83.81
Antigua Guatemala|2146|14.56,-90.73
At Tāj|2147|24.20,23.29
Everett|466|42.41,-71.05
Binghamton|31|42.10,-75.92
Paternò|471|37.57,14.90
Nawanshahr|191|31.12,76.12
Rānāvāv|45|21.69,69.74
Stavroúpoli|850|40.67,22.94
Balfour|747|-26.66,28.59
Dehlorān|1389|32.69,47.27
Burē|627|10.70,37.07
Damaturu|1471|11.75,11.96
Safonovo|822|55.11,33.24
Gavà|182|41.31,2.00
Mei Foo|666|22.34,114.14
Vredenburg|61|-32.91,17.99
Bānka|183|24.88,86.92
Brighton|466|42.35,-71.16
Koumbia|1356|11.80,-13.50
Rasskazovo|886|52.66,41.89
Elmhurst|113|41.90,-87.94
La Lima|392|15.43,-87.92
Hokota|946|36.15,140.52
Thoubāl|926|24.64,94.00
El Milia|1432|36.75,6.27
Ranyah|734|21.25,42.85
Kamen|317|51.59,7.66
Mkushi|899|-13.62,29.39
Vincennes|141|48.85,2.44
Mahmudābād|102|27.29,81.12
Kol’chugino|770|56.30,39.38
Paotana Hat|312|25.66,89.50
Tinghir|1615|31.51,-5.53
Joal|851|14.17,-16.85
Kebri Dahar|608|6.74,44.28
Mairena del Aljarafe|444|37.34,-6.06
Izyum|231|49.21,37.28
Paranhos|994|41.17,-8.60
Wankyi|1644|7.74,-2.10
Şafwá|259|26.65,49.96
Vercelli|372|45.32,8.42
San Benedetto del Tronto|1688|42.96,13.88
Burj al ‘Arab al Jadīdah|57|30.89,29.58
Milavittan|64|8.82,78.09
Uozu|693|36.80,137.40
Igarapé|110|-20.07,-44.30
Dracena|14|-21.48,-51.53
Chefushan|28|34.48,117.75
Pakur|238|24.64,87.84
Cherthala|369|9.68,76.34
Portugalete|790|43.32,-3.02
Aribinda|1946|14.23,-0.87
As Sanţah|515|30.75,31.13
Santa Bárbara|718|7.81,-71.18
Naẕerat ‘Illit|1783|32.71,35.32
Guaramirim|456|-26.47,-49.00
Casalnuovo di Napoli|349|40.91,14.34
Mustafabad|11|30.89,73.50
Al ‘Ayyāţ|71|29.62,31.26
Coyhaique|2148|-45.58,-72.07
Bugo|419|8.51,124.76
Cologno Monzese|235|45.53,9.28
Ambalavao|1146|-21.83,46.93
City of Sammamish|399|47.60,-122.04
Marromeu|442|-18.29,35.95
Masi-Manimba|586|-4.78,17.89
Pontes e Lacerda|495|-15.23,-59.34
Antelope|79|38.71,-121.33
Nāyudupet|177|13.91,79.89
Bauta|1852|22.98,-82.55
Keller|131|32.93,-97.25
Faji Kunda|1634|13.42,-16.67
Martigues|362|43.41,5.06
Caranavi|146|-15.83,-67.57
Campo Verde|495|-15.55,-55.17
Kamra|11|33.85,72.39
Bani Walid|772|31.75,13.98
Pottuvil|1575|6.88,81.83
La Goulette|439|36.82,10.31
Shuanggou|28|34.04,117.58
Zwijndrecht|364|51.82,4.63
Vahdat|2149|38.56,69.01
Lohja|460|60.25,24.07
El Aïoun|556|34.58,-2.51
Farrukhnagar|42|17.08,78.20
Dendermonde|563|51.03,4.10
Volkhov|1689|59.92,32.34
Burhānuddin|1152|22.50,90.72
Chak Thirty-one -Eleven Left|11|30.42,72.70
Puttalam|2150|8.04,79.83
Çumra|228|37.57,32.77
Sesto Fiorentino|756|43.83,11.20
Kafranbel|1453|35.61,36.56
Chaïdári|457|38.01,23.67
Rāmpura|191|30.26,75.24
Biloxi|1332|30.40,-88.89
Hansestadt Stade|580|53.59,9.47
Porangatu|208|-13.44,-49.15
Kālīganj|214|23.41,89.14
Komotiní|2034|41.12,25.41
Tindouf|2151|27.67,-8.15
Waalwijk|1038|51.68,5.07
Nocera Inferiore|349|40.75,14.65
São Bento|343|-2.70,-44.82
Chirakkal|369|11.91,75.36
Middleton|30|53.55,-2.20
Apex|347|35.73,-78.85
Argungu|1576|12.74,4.53
Havant|30|50.86,-0.99
Kirkby|30|53.48,-2.89
Mauriti|122|-7.39,-38.77
Aş Şalāḩāt|492|31.00,31.63
Al ‘Ayn as Sukhnah|435|29.59,32.34
Ain Sukhna|435|29.60,32.32
West Lafayette|360|40.43,-86.91
Dohār|20|23.59,90.14
Misterbianco|471|37.52,15.01
Dara|1549|15.35,-15.48
Gudong|48|25.34,98.48
Carshalton|30|51.37,-0.17
Afif|74|23.91,42.92
Aru|713|2.86,30.84
Rovenky|716|48.08,39.38
Chirkunda|238|23.75,86.79
Neyrīz|260|29.20,54.33
Karlovy Vary|2152|50.23,12.87
Yefremov|609|53.14,38.12
Coonoor|64|11.35,76.79
Pingli|12|32.38,109.35
Minamiawaji|209|34.27,134.78
Canela|217|-29.36,-50.81
West Vancouver|459|49.33,-123.16
Mumias|163|0.33,34.49
Contumo|656|11.85,-15.62
Sarpol-e Z̄ahāb|493|34.46,45.86
Pāndhurnā|148|21.60,78.53
Santo Domingo|1002|22.59,-80.24
Kireçocağı|168|37.05,35.23
Shertallai|369|9.69,76.34
San Giorgio a Cremano|349|40.83,14.34
Zouzhuang|28|34.60,118.05
Kodur|369|11.02,76.07
Bāfq|612|31.60,55.40
Luebo|484|-5.35,21.42
Vélingara|1597|13.15,-14.12
Cutler Bay|322|25.58,-80.34
Marseille 03|362|43.30,5.38
Centar Župa|2153|41.48,20.56
Dangjiang|47|21.65,109.12
Anzio|130|41.45,12.62
Katete|829|-14.05,32.08
Kasangulu|674|-4.58,15.17
Ping Shan|907|22.44,114.01
Titusville|322|28.61,-80.81
Tangba|1|30.02,105.80
Mbulu|1876|-3.85,35.53
Autlán de Navarro|219|19.77,-104.37
Liberia|2154|10.64,-85.44
Sololá|2155|14.77,-91.18
Giddarbāha|191|30.20,74.67
Barra Velha|456|-26.63,-48.68
Nurmijärvi|460|60.46,24.81
Meddappakkam|64|12.92,80.19
Santiago de Veraguas|2156|8.10,-80.98
Altoona|198|40.52,-78.39
Nandikotkūr|177|15.86,78.27
Bourg-en-Bresse|572|46.21,5.23
Boston|30|52.98,-0.03
Newark|79|37.53,-122.04
Kanevskaya|357|46.10,38.98
Masagua|1318|14.20,-90.85
Obala|248|4.17,11.53
Khalīlābād|102|26.77,83.07
Mangbwalu|713|1.94,30.04
Soccavo|349|40.85,14.19
Mocímboa da Praia|1049|-11.35,40.35
Achaguas|1056|7.78,-68.22
Chittaranjan|65|23.86,86.90
Hashtpar|513|37.80,48.91
Oro Valley|188|32.39,-110.97
Sedrata|1334|36.13,7.53
Salcedo|2157|19.38,-70.42
Goianira|208|-16.50,-49.43
Chiquinquirá|1255|5.62,-73.82
Obita|702|32.82,129.88
Mafeteng|2158|-29.82,27.24
Gaoua|2159|10.33,-3.18
Jardinópolis|14|-21.02,-47.76
Pāthardih|238|23.67,86.43
Vlissingen|2144|51.44,3.57
Nongzhang|48|24.62,97.88
Spassk-Dal’niy|502|44.60,132.82
Chāmpa|315|22.04,82.64
Wismar|1170|53.89,11.46
Saint Louis Park|697|44.95,-93.35
Mehkar|13|20.15,76.57
Jaraguá|208|-15.76,-49.33
Mangaratiba|43|-22.96,-44.04
Moatize|771|-16.12,33.73
Enfield|1357|41.98,-72.59
Cordovil|43|-22.83,-43.30
Shebekino|794|50.41,36.93
San Isidro|514|-34.47,-58.52
Ridderkerk|364|51.87,4.60
Chernyakhovsk|617|54.63,21.82
Drachten|1485|53.11,6.10
Gladstone|105|-23.85,151.26
Beveren|563|51.21,4.26
Vinzons|1203|14.17,122.91
Antequera|444|37.02,-4.56
Dhanpuri|148|23.19,81.56
Presidente Dutra|343|-5.29,-44.49
Lundazi|829|-12.29,33.18
Sidi Amar|800|36.82,7.72
Mamanguape|383|-6.84,-35.13
Takikawa|154|43.55,141.91
Fouchana|1500|36.70,10.17
Castleford|30|53.73,-1.36
Akçaabat|1022|41.02,39.57
Dublin|346|40.10,-83.11
Xinguara|215|-7.10,-49.94
Chiapa de Corzo|503|16.71,-93.01
Soliman|1585|36.70,10.49
Kiryat Ono|665|32.06,34.86
Bangi|380|2.90,101.78
Maroantsetra|2160|-15.44,49.74
Sundergarh|267|22.12,84.03
Bắc Kạn|685|22.15,105.83
Sarāb|230|37.94,47.54
Soest|743|52.17,5.29
Slavonski Brod|2161|45.16,18.02
Lapa|156|-25.77,-49.72
Masuda|1144|34.67,131.85
Devinuwara|1660|5.93,80.59
Myawaddy|2088|16.69,98.51
Taman Permas Jaya|367|1.51,103.82
Elmina|380|3.19,101.52
Kanganpur|11|30.76,74.12
Paşcani|741|47.25,26.72
Jedeïda|1743|36.83,9.92
Ikwiriri|962|-7.96,38.97
Igunga|862|-4.28,33.88
Diobahika|848|-3.34,31.52
Mwandege|962|-6.98,39.29
Dīg|94|27.47,77.33
Hekou|48|22.54,104.01
Tuckahoe|644|37.59,-77.56
Koysinceq|193|36.08,44.63
Marhanets|329|47.63,34.62
Sariaya|345|13.96,121.53
Roermond|1492|51.19,5.99
Inabe|869|35.11,136.57
Potomac|517|39.02,-77.21
Kampung Perak|548|3.87,102.59
Bobigny|141|48.91,2.45
Cleveland Heights|346|41.52,-81.56
Montluçon|572|46.34,2.60
Sykiés|850|40.65,22.95
Yanguan|72|34.26,105.46
Scandicci|756|43.75,11.19
Homa Bay|2162|-0.53,34.46
Râs el Oued|1312|35.94,5.03
Dededo Village|2163|13.52,144.84
Āstāneh-ye Ashrafīyeh|513|37.26,49.94
Parang|252|7.37,124.27
Altay|839|49.74,84.25
Candi Prambanan|179|-7.75,110.49
Sayreville|914|40.46,-74.36
Shangyun|48|23.05,99.83
Currais Novos|358|-6.26,-36.52
Kafr al Kurdī|492|31.17,31.77
Catford|30|51.44,-0.02
Port Loko|2164|8.77,-12.79
Vallenar|1447|-28.58,-70.76
Kimje|479|35.80,126.89
Āz̄arshahr|230|37.76,45.98
Aliağa|100|38.80,26.97
Orani|607|14.80,120.54
Dois Vizinhos|156|-25.73,-53.06
Tumsar|13|21.38,79.73
Pasaje|898|-3.33,-79.81
Marau|217|-28.45,-52.20
Angol|1034|-37.80,-72.72
Rameswaram|64|9.29,79.31
Ras Gharib|1131|28.36,33.08
Canlaon|333|10.39,123.22
Bangarapet|33|12.99,78.18
Aubagne|362|43.29,5.57
Shinden|243|36.00,139.62
Choibalsan|2165|48.07,114.53
Hackensack|914|40.89,-74.04
Jamundí|123|3.26,-76.54
Pederneiras|14|-22.35,-48.77
Dráma|2034|41.15,24.15
Tānda|102|28.98,78.94
Valenciennes|1029|50.36,3.53
Aksu|827|52.04,76.93
Santana do Paraíso|110|-19.36,-42.57
Damyang|928|35.32,126.98
Maragogipe|111|-12.78,-38.92
Rumia|605|54.57,18.39
Vishāram|64|12.92,79.28
Strezhevoy|525|60.73,77.59
Thiruthani|64|13.18,79.62
Sentani|698|-2.57,140.51
Salinópolis|215|-0.62,-47.35
Pine Bluff|1148|34.23,-92.00
Dahuangshan|28|34.29,117.34
Digras|13|20.10,77.72
San Buenaventura|189|19.30,-98.86
Bryanka|716|48.51,38.67
Ṭikāpur|1138|28.53,81.12
Xique-Xique|111|-10.82,-42.73
May Pen|2166|17.96,-77.25
Chone|836|-0.70,-80.09
Al ‘Azīzīyah|856|32.91,45.06
Si Sa Ket|2167|15.11,104.33
Salisbury|30|51.07,-1.80
Hegou|28|34.41,118.12
Amberg|213|49.44,11.86
Beaufort West|61|-32.36,22.58
Worksop|30|53.30,-1.12
Reino de Bandim|656|11.85,-15.60
Bambanglipuro|744|-7.95,110.28
Sakura|577|36.72,139.99
West Seneca|31|42.85,-78.80
Pontefract|30|53.69,-1.31
Sīdī Sālim|1181|31.27,30.79
Maradu|369|9.94,76.32
Radomsko|478|51.07,19.44
Suresnes|141|48.87,2.23
Cerquilho|14|-23.16,-47.74
Linden|2168|6.01,-58.31
Azemmour|82|33.29,-8.34
Neustadt am Rübenberge|580|52.50,9.46
Strongsville|346|41.31,-81.84
Ponte de Lima|2169|41.77,-8.58
Bāndīkūi|94|27.05,76.57
Meudon|141|48.81,2.23
Erkelenz|317|51.08,6.32
Keşan|1227|40.86,26.63
Thị Trấn Sao Vàng|371|19.89,105.46
Dowleswaram|177|16.95,81.78
Coachella|79|33.68,-116.17
Ki̇̄rtipur|226|27.68,85.28
Pradera|123|3.42,-76.24
Hagi|961|34.40,131.42
Homburg|1217|49.33,7.34
Gogrial|1779|8.53,28.10
Lubny|920|50.01,33.00
Bālāpur|13|20.67,76.77
Tondalam|64|11.50,76.35
Marseille 05|362|43.30,5.40
Straubing|213|48.88,12.57
Grantham|30|52.91,-0.64
Bordj Menaïel|1999|36.74,3.72
Kamen’-na-Obi|485|53.79,81.33
Mae Sot|2170|16.72,98.57
Jawaharnagar|42|17.51,78.57
Qisha|47|21.58,108.48
Shuitu|1|29.78,106.50
Akhtubinsk|560|48.28,46.17
Mach|201|29.86,67.33
Mawlaik|787|23.64,94.40
Guxian|27|36.73,120.23
Kafr Şaqr|667|30.79,31.63
Oued Fodda|1234|36.19,1.53
Lukavac|437|44.54,18.53
Cabaiguán|1464|22.08,-79.50
Zduńska Wola|478|51.60,18.94
Magdanly|1052|37.81,66.06
Frosinone|130|41.64,13.34
Bentonville|1148|36.37,-94.21
Fort Pierce|322|27.45,-80.33
Homnābād|33|17.77,77.13
Ar Raḩmānīyah|846|31.10,30.64
Hassi Messaoud|1266|31.68,6.07
Hinatuan|860|8.37,126.33
Paraíba do Sul|43|-22.16,-43.29
Véroia|850|40.52,22.20
Bridgewater|914|40.60,-74.65
Koesan|368|36.81,127.79
Beyşehir|228|37.68,31.72
Memāri|65|23.18,88.10
Dêrelûk Devera Nihêliya|801|37.06,43.65
Chieti|1511|42.35,14.16
Oku|683|6.25,10.43
Itararé|14|-24.11,-49.33
Sieradz|478|51.60,18.73
Aliwal North|305|-30.69,26.71
Merksem|563|51.25,4.45
Regla|140|23.13,-82.33
Alcamo|471|37.98,12.96
São Sebastião do Passé|111|-12.51,-38.50
Nova Kakhovka|1894|46.76,33.36
Fayzabad|2171|37.12,70.58
Jiushan|27|36.20,118.47
Nāndūra|13|20.83,76.46
Bandar Baharu|552|5.13,100.50
Balcarce|514|-37.85,-58.26
Xindian|28|34.14,118.34
Lago da Pedra|343|-4.56,-45.13
Kottangara|369|8.92,76.65
Sugito|243|36.03,139.73
Danville|79|37.82,-122.00
Bayonne|963|43.49,-1.47
Phumĭ Yoŭl Toŭng|376|11.28,104.74
Alzira|382|39.15,-0.43
Angul|267|20.84,85.10
Kōttakkal|369|11.00,76.01
Kandiaro|17|27.06,68.21
Kołobrzeg|720|54.18,15.58
Libāspur|18|28.75,77.15
Istres|362|43.51,4.99
Bluefields|2045|12.01,-83.76
Santo Antônio da Platina|156|-23.30,-50.08
Cuscatancingo|566|13.73,-89.18
Youting|1|29.43,105.74
Dalli Rājhara|315|20.59,81.08
Shinshiro|129|34.90,137.50
Yuzawa|863|39.17,140.50
Hājīganj|77|23.25,90.86
Eqlīd|260|30.90,52.70
Kālpi|102|26.12,79.73
Næstved|2041|55.23,11.76
São Miguel d'Oeste|456|-26.73,-53.52
Oakland Park|322|26.17,-80.13
Qingshanquan|28|34.42,117.36
Thionville|930|49.36,6.16
Thatta|17|24.75,67.92
Willesden|30|51.53,-0.23
Onoda|961|34.00,131.18
Aracati|122|-4.56,-37.77
Jintūr|13|19.61,76.69
Ketanggungan|179|-6.94,108.89
Birecik|649|37.03,37.98
Attleboro|466|41.94,-71.29
Daman|1629|20.41,72.83
Rāmnagar|102|25.27,83.03
Songhwa|1083|38.36,125.14
Villa Constitución|337|-33.23,-60.33
Phumĭ Véal Srê|376|10.98,104.78
Mantes-la-Jolie|141|48.99,1.72
Anekal|33|12.71,77.70
Lagunillas|174|10.13,-71.26
Sonqor|493|34.78,47.60
Karacabey|91|40.21,28.36
Compiègne|1029|49.42,2.83
Caojie|1|30.00,106.39
Otofuke|154|42.99,143.20
Seabra|111|-12.42,-41.77
Severn|517|39.14,-76.70
Kalaa Srira|1087|35.82,10.56
Akkarampalle|177|13.65,79.42
Rafaḩ|1166|31.28,34.24
Blacksburg|644|37.23,-80.41
Hammam-Lif|1500|36.73,10.34
Haltom City|131|32.80,-97.27
Nefas Mewch’a|627|11.73,38.47
Yangiyer|1680|40.27,68.82
Fenoarivo Atsinanana|2160|-17.38,49.41
Memmingen|213|47.98,10.19
Amadeo|345|14.17,120.92
Siyabuswa|747|-25.11,29.04
Petroşani|1861|45.42,23.37
Nidadavole|177|16.91,81.67
Rio Grande da Serra|14|-23.74,-46.40
Ţūlkarm|1300|32.31,35.03
Lompoc|79|34.64,-120.46
Raisen|148|23.33,77.78
Mbanga|239|4.50,9.57
Kobayashi|710|31.98,130.98
Kanyobagonga|905|-0.70,29.17
Boû Arfa|818|36.46,2.81
Marino|130|41.77,12.66
Brühl|317|50.83,6.90
Drogheda|318|53.72,-6.35
Krasnyy Sulin|290|47.89,40.07
Panambi|217|-28.29,-53.50
Beiwangli|49|38.62,115.40
Şereflikoçhisar|84|38.94,33.54
Gūduvāncheri|64|12.85,80.06
Zuénoula|682|7.43,-6.05
Kabeya-Kamwanga|144|-6.00,23.25
Wesley Chapel|322|28.24,-82.33
Ust’-Labinsk|357|45.21,39.69
Kinoi|1222|-1.66,37.37
Kenol|1183|-0.94,37.12
Fatehpur|11|31.18,71.20
Zhushan|35|23.76,120.68
Myski|537|53.72,87.80
Usinsk|1015|66.01,57.53
Kardzhali|2172|41.65,25.37
Mieres|944|43.25,-5.77
Iwanuma|298|38.10,140.86
Varangaon|13|21.02,75.91
Urbandale|1115|41.63,-93.71
Souq Larb’a al Gharb|186|34.69,-6.00
Georgetown|103|43.65,-79.92
Shuanglong|2|28.45,104.34
Sihorā|148|23.49,80.10
San Vicente de Tagua Tagua|1118|-34.44,-71.08
Nanjō|852|26.14,127.77
Sarikei|707|2.12,111.52
Rembangan|179|-6.70,111.34
Malemba|397|-10.38,24.55
Binmaley|1261|16.03,120.27
Fastiv|1130|50.08,29.92
Rtishchevo|374|52.26,43.79
Faya-Largeau|2173|17.93,19.10
Hódmezővásárhely|1298|46.42,20.33
Calulo|1134|-10.00,14.90
Turnhout|563|51.32,4.94
Piendamo|847|2.64,-76.53
Alapayevsk|216|57.85,61.69
Nansio|1218|-2.13,33.05
Xonobod|414|40.80,72.97
Himi|693|36.85,136.98
York|198|39.96,-76.73
Nevers|1305|46.99,3.16
Sour el Ghozlane|1866|36.15,3.69
Kachkanar|216|58.70,59.48
Naţanz|204|33.51,51.92
Concord|1566|43.21,-71.54
North Miami Beach|322|25.93,-80.16
Hlotse|1936|-28.87,28.05
El Centro|79|32.79,-115.56
Chidawa|94|28.24,75.64
Ogi|1048|33.28,130.20
Coatbridge|489|55.86,-4.02
Sayansk|491|54.11,102.18
Gaojia|1|30.02,107.86
Ahmadpur|13|18.71,76.94
Cradock|305|-32.16,25.62
Benjamin Constant|135|-4.38,-70.03
Fellbach|497|48.81,9.28
Lashkar Gāh|2174|31.59,64.37
Caijia|1|28.91,106.34
Ḩasanābād|41|35.37,51.23
Lehrte|580|52.37,9.98
Nordhausen|1099|51.50,10.80
Serrana|14|-21.21,-47.60
North Brunswick|914|40.45,-74.48
Livramento de Nossa Senhora|111|-13.64,-41.84
Morowa|129|35.10,137.07
Muţūbas|1181|31.29,30.52
Cleveland|441|35.16,-84.88
Artigas|2175|-30.40,-56.47
Olavanna|369|11.22,75.83
San Germán|838|20.60,-76.13
Ramallah|1300|31.90,35.20
Tamworth|51|-31.09,150.93
Etten-Leur|1038|51.57,4.64
Cyangugu|1256|-2.48,28.91
Tchaourou|983|8.89,2.60
Salinas|2176|-2.21,-80.95
Shefar‘am|1783|32.81,35.17
Nonsan|461|36.20,127.08
Chartres|1383|48.45,1.49
Hoeryŏng|830|42.44,129.75
Amontada|122|-3.36,-39.83
Nyaung|68|16.83,96.09
Tutayev|499|57.87,39.53
North Bethesda|517|39.04,-77.12
Llefià|182|41.44,2.22
Águas Belas|187|-9.11,-37.12
Merthyr Tydfil|752|51.75,-3.38
Beaumont|79|33.93,-116.98
Gobārdānga|65|22.88,88.75
Paso de los Libres|793|-29.71,-57.09
Kemisē|627|10.72,39.87
Melmadai|64|9.93,78.15
Lombard|113|41.88,-88.01
Saint Thomas Mount|64|13.00,80.20
Great Sankey|30|53.39,-2.64
Yellandu|42|17.59,80.32
Bountiful|1107|40.89,-111.88
Nova Viçosa|111|-17.89,-39.37
Bavet|2177|11.06,106.14
Ōkubo-naka|107|34.40,135.34
Rizhuang|27|36.95,120.38
Gebog|179|-6.74,110.84
Hāflong|334|25.16,93.02
Bexhill-on-Sea|30|50.85,0.47
Zagora|1615|30.33,-5.84
Han’airike|75|37.54,80.12
Muyuka|1072|4.29,9.41
Salto de Pirapora|14|-23.65,-47.57
Píritu|1198|9.37,-69.21
Shyorongi|1335|-1.85,29.96
Akaiwa|427|34.81,134.02
Sevilla|123|4.27,-75.93
Tamu|787|24.22,94.31
Thun|1494|46.75,7.62
Ampara|1575|7.30,81.68
Vera Cruz|111|-12.96,-38.61
Santa Quitéria|122|-4.33,-40.16
Polavaram|177|17.25,81.64
Lambayeque|498|-6.70,-79.91
North Lauderdale|322|26.22,-80.23
Colmenar Viejo|89|40.66,-3.77
Kanuru|177|16.29,81.25
Ranchuelo|1002|22.37,-80.15
Bangangté|748|5.14,10.53
Mexico|607|15.06,120.72
Jilib|2178|0.49,42.79
Bodupāl|42|17.42,78.58
Pattani|2179|6.87,101.25
Santo Antônio de Pádua|43|-21.54,-42.18
Campina Grande do Sul|156|-25.31,-49.06
Shihao|1|28.54,106.68
Cheshunt|30|51.70,-0.03
Yeongdong|368|36.17,127.78
Ashton-under-Lyne|30|53.49,-2.10
Jingguan|1|29.90,106.56
Freiberg|530|50.91,13.34
Rāmachandrapuram|177|16.84,82.03
Paracambi|43|-22.61,-43.71
Arcos|110|-20.28,-45.54
Erlin|35|23.90,120.37
Prievidza|1977|48.77,18.63
Masalani|2180|-1.69,40.17
Bulancak|1474|40.94,38.23
Leigh|30|53.50,-2.52
Burleson|131|32.54,-97.32
Itaberaí|208|-16.02,-49.81
Sertolovo|1689|60.14,30.20
Ch’ŏsal-li|659|39.40,125.51
Picsi|498|-6.72,-79.77
Ocoee|322|28.57,-81.54
Panachikkad|369|9.53,76.54
Gereshk|2174|31.82,64.57
Konongo|118|6.62,-1.22
Pirmasens|1080|49.20,7.61
Quinte West|103|44.11,-77.57
Farah|2181|32.37,62.12
Goslar|580|51.90,10.43
Uruará|215|-3.72,-53.74
Bietigheim-Bissingen|497|48.94,9.12
Cové|1523|7.22,2.34
Hoàn Lão|1281|17.58,106.53
Chatham|103|42.41,-82.18
Filderstadt|497|48.66,9.22
Ḩajjah|2182|15.69,43.61
Leatherhead|30|51.30,-0.33
Sagae|1006|38.37,140.27
Mercedes|2183|-33.25,-58.03
Sakété|2099|6.74,2.66
São Lourenço do Sul|217|-31.37,-51.98
Taketoyo|129|34.85,136.92
Shōranūr|369|10.76,76.27
Juexi|2|28.92,104.26
Sabang|953|5.89,95.32
Samal|165|7.07,125.71
Phatthalung|2184|7.62,100.08
Torre Annunziata|349|40.75,14.45
Pinamalayan|1082|13.05,121.46
Dubbo|51|-32.24,148.60
Hyvinge|460|60.63,24.87
Purísima de Bustos|197|21.03,-101.88
Villa Ángela|891|-27.58,-60.71
Berchem|563|51.19,4.43
Ashburn|644|39.04,-77.49
Fundong|683|6.28,10.28
Suhl|1099|50.61,10.69
Ambositra|2185|-20.53,47.24
Maruobara|396|34.74,138.14
Pinto|89|40.24,-3.70
Southington|1357|41.60,-72.88
Kumi|1563|1.46,33.94
Pasni|201|25.26,63.47
Pallikaranai|64|12.94,80.22
Teupasenti|1046|14.22,-86.70
Gonābād|132|34.35,58.68
Augusta|584|33.47,-81.97
Diégonéfla|927|6.29,-5.57
Caripito|474|10.11,-63.10
Las Tejerías|628|10.25,-67.17
Gaozuo|28|33.90,118.04
Villa de Mayo|514|-34.50,-58.68
Bozeman|1531|45.68,-111.04
Fāraskūr|867|31.33,31.72
Malgobek|1283|43.51,44.59
G’ijduvon Shahri|919|40.10,64.68
Otwock|178|52.11,21.26
Kāndhla|102|29.32,77.27
Barwāla|232|29.37,75.91
Volksrust|747|-27.37,29.88
Nilithi|18|28.65,77.06
Miliana|1760|36.31,2.22
Newark on Trent|30|53.07,-0.82
Marseille 06|362|43.29,5.38
Sierra Vista|188|31.55,-110.30
Le Cannet|362|43.58,7.02
Jambusar|45|22.05,72.80
Mouila|2186|-1.87,11.06
Shimabara|702|32.78,130.37
Okino|420|32.87,130.79
Nakatogari|396|35.14,138.90
Freeport|31|40.66,-73.58
Miranda|847|3.25,-76.23
El Ain|918|34.80,10.78
Innisfil|103|44.30,-79.65
Weinheim|497|49.55,8.67
Turda|903|46.57,23.78
Rodgau|469|50.03,8.89
Medgidia|849|44.25,28.28
Luntai|75|41.78,84.27
Murang’a|1183|-0.72,37.15
Morshansk|886|53.44,41.81
Pedra Branca|122|-5.45,-39.72
Oshakati|2187|-17.79,15.70
Sovetsk|617|55.08,21.88
Pittsfield|466|42.45,-73.25
General Pacheco|514|-34.45,-58.64
Varkala|369|8.73,76.72
Unnan|1144|35.24,132.90
Kātol|13|21.27,78.59
Hilo|780|19.73,-155.09
Konārak|542|25.36,60.40
Kopali|238|22.84,86.19
Tizayuca|981|19.84,-98.98
Maḩallāt|590|33.91,50.45
Lugoj|1001|45.69,21.90
Prostějov|1622|49.47,17.11
Al Bukayrīyah|415|26.14,43.66
Sainthia|65|23.95,87.68
Bellinzona|1927|46.19,9.02
Bad Kreuznach|1080|49.84,7.87
West Babylon|31|40.72,-73.35
Kuiya|75|37.30,79.64
Qalqīlyah|1300|32.19,34.97
DeKalb|113|41.93,-88.75
Munsan|265|37.86,126.78
Choornikkara|369|10.09,76.34
Adeje|739|28.12,-16.73
Bhanga|20|23.39,89.98
Dodola|638|6.98,39.18
Ādēt|627|11.27,37.48
Moroleón|197|20.13,-101.19
Lamphun|2188|18.58,99.01
Nogoyá|1007|-32.39,-59.79
Milas|1664|37.32,27.78
San Bruno|79|37.63,-122.41
Vilankulo|1466|-22.00,35.32
Ryūō|1196|35.65,138.50
Mitsuke|393|37.53,138.93
Altamonte Springs|322|28.66,-81.37
Nishifukuma|194|33.77,130.47
Zhigou|27|35.92,119.22
Tarauacá|687|-8.16,-70.77
Bowangshan|2|28.31,105.05
Byumba|1335|-1.58,30.07
Svitlovodsk|1095|49.06,33.25
Mariinsk|537|56.21,87.73
Krasnoufimsk|216|56.61,57.77
Pedreira|14|-22.74,-46.90
Dundalk|318|54.00,-6.42
Kamaishi|892|39.28,141.87
Bell Gardens|79|33.97,-118.15
Zhitikara|1125|52.19,61.20
Warin Chamrap|1490|15.19,104.86
Bakau|803|13.48,-16.68
Heerenveen|1485|52.96,5.92
Schertz|131|29.55,-98.27
Kamal Pur Majra Burari|18|28.75,77.19
East Boston|466|42.38,-71.04
Jerez de García Salinas|1264|22.65,-102.99
Kencong|95|-8.28,113.37
Barhiya|183|25.29,86.02
Huangji|28|34.43,116.98
Monheim am Rhein|317|51.09,6.89
Biella|372|45.56,8.06
Yatomi|129|35.11,136.73
Sojat|94|25.92,73.67
Zhengji|28|34.44,117.04
Jesús María|429|21.96,-102.34
Malmesbury|61|-33.46,18.73
Kronstadt|55|59.99,29.78
Abū Ḩammād|667|30.54,31.68
Gifhorn|580|52.48,10.55
Kālimpong|65|27.03,88.63
Möng La|1200|21.67,100.01
Rosário|343|-2.94,-44.25
Jiangping|47|21.60,108.15
Vyshneve|1130|50.39,30.37
Sandıklı|999|38.46,30.27
Periyakulam|64|10.12,77.54
Lai Châu|2189|22.40,103.46
Mkhuhlu|747|-24.99,31.24
Olival|579|38.77,-9.25
Morgan Hill|79|37.13,-121.65
Santo Antônio da Patrulha|217|-29.82,-50.52
Palenque|503|17.51,-91.98
Simdega|238|22.62,84.50
Bothell|399|47.76,-122.21
Izúcar de Matamoros|180|18.60,-98.46
Fond du Lac|534|43.77,-88.44
Bishrāmpur|238|24.25,83.93
Kottuvalli|369|10.11,76.25
Sant Feliu de Llobregat|182|41.38,2.05
Baichihe|27|36.12,119.53
Kundian|11|32.46,71.48
Āsasa|638|7.10,39.20
Zavolzh’ye|257|56.64,43.39
Novodvinsk|782|64.42,40.82
Khashm al Qirbah|758|14.97,35.92
Bairāgnia|183|26.74,85.27
Sicklerville|914|39.72,-74.97
Sayreville Junction|914|40.47,-74.33
Lakhdaria|1866|36.56,3.59
Diglipur|1555|13.27,93.00
Panipat Taraf Ansar|232|29.41,76.95
Ranjangaon S|13|19.84,75.21
Balykchy|1726|42.46,76.19
Farmington|532|36.73,-108.22
Salem|466|42.52,-70.90
Kakkodi|369|11.32,75.80
Kakira|1563|0.51,33.29
Tushan|28|34.22,117.84
Mahbūbābād|42|17.60,80.00
Arlington|466|42.42,-71.16
Perumbaikad|369|9.62,76.53
Sébikhotane|115|14.75,-17.14
Wattrelos|1029|50.70,3.22
Ārvi|13|21.00,78.23
Kyaukpadaung|270|20.84,95.13
Misawa|882|40.69,141.39
Passi|620|11.11,122.64
Panji|95|-7.73,114.10
Recodo|320|6.95,121.96
Salaberry-de-Valleyfield|173|45.25,-74.13
Châteauguay|173|45.38,-73.75
Parāsia|148|22.19,78.76
Laguna|456|-28.48,-48.78
Sivaganga|64|9.85,78.48
Santa Maria da Boa Vista|187|-8.81,-39.83
Kyauktan|787|24.28,95.89
Altadena|79|34.19,-118.13
Su-ngai Kolok|2126|6.03,101.97
Sharypovo|299|55.54,89.20
Limbdi|45|22.57,71.81
Fairfield|346|39.35,-84.56
Guandu|1|30.96,109.85
Ấp Một|212|9.84,105.54
Caluire-et-Cuire|572|45.79,4.85
Seregno|235|45.65,9.21
Gumel|1163|12.63,9.39
Wallsend|30|54.99,-1.53
Dunkwa|1119|5.96,-1.78
Paidha|1237|2.42,30.99
Rancho Palos Verdes|79|33.74,-118.39
Leighton Buzzard|30|51.92,-0.66
Maniwa|427|35.11,133.72
San Antonio de los Baños|1852|22.89,-82.51
Rottenburg|497|48.48,8.94
Gap|362|44.56,6.08
Ait Ourir|323|31.57,-7.66
Wakema|1035|16.60,95.18
Kasai|209|34.93,134.85
Lytham St Annes|30|53.74,-3.00
North Highlands|79|38.69,-121.37
Las Choapas|670|17.91,-94.10
Hammam Sousse|1087|35.86,10.60
Redruth|30|50.23,-5.22
Fontem|1072|5.47,9.88
Moline|113|41.51,-90.52
Canning Town|30|51.51,0.02
Nakano|751|36.75,138.37
Basauri|790|43.24,-2.89
Chavara|369|8.97,76.54
Bhātpāra Abhaynagar|214|23.01,89.44
Boujdour|1175|26.13,-14.49
Webuye|1870|0.60,34.77
Bieńczyce|385|50.09,20.03
Tucupido|1270|9.27,-65.77
Dahegām|45|23.17,72.82
Manacor|658|39.57,3.21
Koryazhma|782|61.31,47.15
Sukheke Mandi|11|31.87,73.51
Tuusula|460|60.40,25.03
Cacocum|838|20.74,-76.33
Taifa|155|5.66,-0.25
Virei|989|-15.73,12.95
Shāhābād|232|30.17,76.87
East Concord|1566|43.24,-71.54
Tha Yang|2097|12.96,99.91
Awaji|209|34.48,134.93
Jefferson City|616|38.58,-92.17
Jamjamāl|361|35.53,44.83
Comé|2190|6.41,1.88
Henrietta|31|43.06,-77.61
Talence|963|44.81,-0.59
Simão Dias|455|-10.74,-37.81
Pu’an|2|32.04,105.47
Machalí|1118|-34.18,-70.65
Novozybkov|671|52.54,31.94
Freising|213|48.40,11.75
Seodong|604|33.48,126.49
Rockwall|131|32.93,-96.46
Compostela|165|7.67,126.09
Kai Tak|690|22.32,114.20
Saran|595|49.80,72.83
Wesselsbron|539|-27.85,26.37
Luobuqiongzi|365|29.17,89.25
Weiden|213|49.68,12.16
Plainfield|113|41.63,-88.20
Famagusta|2191|35.12,33.94
Jaspur|571|29.28,78.83
Shimo-tsuma|946|36.18,139.97
Empalme|388|27.96,-110.81
Thān|45|22.57,71.20
Kaufbeuren|213|47.88,10.62
Lomonosov|55|59.91,29.77
Göyçay|2192|40.65,47.74
Barra de São Francisco|574|-18.75,-40.89
Indralaya|170|-3.25,104.68
Iwai|946|36.05,139.90
Partizansk|502|43.12,133.12
Selebi-Phikwe|2193|-21.98,27.84
Santa Helena|343|-2.23,-45.30
Tikrīt|1247|34.62,43.68
‘Irbīn|1558|33.54,36.37
Cintalapa de Figueroa|503|16.68,-93.72
Lidingö|210|59.37,18.13
Naju|928|35.03,126.72
Bāola|45|22.83,72.36
Wum|683|6.38,10.07
Suakin|603|19.11,37.33
Burlington|2194|44.48,-73.21
Kōta|129|34.87,137.17
Armação dos Búzios|43|-22.75,-41.88
Maubin|1035|16.73,95.65
E’erguna|85|50.22,120.17
Mbala|1229|-8.84,31.37
Nettetal|317|51.32,6.28
Daizhuang|28|34.51,117.85
Alès|582|44.12,4.08
Soavinandriana|1809|-19.17,46.73
Khekra|102|28.87,77.28
Afogados da Ingazeira|187|-7.75,-37.64
Rohnert Park|79|38.34,-122.70
Santos Dumont|110|-21.46,-43.55
Baturaden|179|-7.30,109.22
Bhupalpally|42|18.43,79.86
Zhuhai|1|29.37,105.88
Dīnhāta|65|26.14,89.46
Qushi|48|25.22,98.60
Kabkābīyah|996|13.65,24.08
Aland|33|17.56,76.57
Bourem|1423|16.95,-0.35
Kotabumi|300|-4.83,104.88
Thin Gan Kyun Gyi|68|16.96,96.16
Minamishimabara|702|32.67,130.27
Dunakeszi|1836|47.64,19.14
Imperia|519|43.89,8.04
Qā’en|1173|33.73,59.18
Sangarébougou|1439|12.71,-7.90
Amagi|194|33.42,130.65
Urbana|113|40.11,-88.21
Naini Tāl|571|29.40,79.45
Guangtong|48|25.17,101.75
Idar|45|23.84,73.00
Chinnamanūr|64|9.84,77.38
Pallisa|1563|1.15,33.71
Kasanje|185|0.15,32.40
Gennevilliers|141|48.93,2.30
Nadi|2048|-17.80,177.42
Bhawāni Mandi|148|24.42,75.84
Bucha|1130|50.55,30.21
Paranaíba|351|-19.68,-51.19
Andover|30|51.21,-1.49
Kyathampalle|42|19.67,78.53
Jamaame|1043|0.07,42.74
Juventino Rosas|197|20.64,-101.00
Mali|72|34.66,104.70
Myanaung|1035|18.29,95.32
Mucuri|111|-18.09,-39.55
Civitanova Marche|1688|43.30,13.72
Chilecito|1232|-29.16,-67.50
Lucena|444|37.41,-4.49
Rimouski|173|48.45,-68.52
Baardheere|1823|2.34,42.28
Konakovo|684|56.70,36.77
Sikandra Rao|102|27.69,78.38
Palladam|64|10.99,77.29
Lālmohan|1152|22.34,90.74
Yaguajay|1464|22.33,-79.24
Itarema|122|-2.92,-39.91
Santa Elena|2176|-2.23,-80.86
Fareham|30|50.85,-1.18
Gravina in Puglia|854|40.82,16.42
Balulang|419|8.45,124.63
Oke Kan|68|16.85,96.07
Mer’āwī|627|11.42,37.17
Midland|475|43.62,-84.25
Malianzhuang|27|37.07,120.46
Rāzām|177|18.45,83.66
Prescott Valley|188|34.61,-112.32
Bilajari|128|40.44,49.81
Talghar|2195|43.30,77.24
Durian Tunggal|520|2.31,102.28
Joint Base Pearl Harbor Hickam|780|21.35,-157.95
Kenscoff|264|18.45,-72.28
Sokol|855|59.46,40.12
Njoro|526|-0.33,35.94
Mentakab|548|3.49,102.35
Poldasht|523|39.35,45.07
Esperanza|2110|19.58,-70.98
Konayev|2195|43.87,77.06
State College|198|40.79,-77.86
Jājpur|267|20.85,86.34
Alatyr’|597|54.84,46.58
Jora|148|26.34,77.81
Concón|811|-32.92,-71.52
Zacatelco|1723|19.22,-98.24
Santyoku|814|37.44,129.17
Cantel|1225|14.81,-91.46
Dar Chabanne|1585|36.47,10.75
Kearny|914|40.77,-74.15
Canning|65|22.31,88.67
Jangseong|928|35.30,126.78
Khairābād|102|27.53,80.75
Amangarh|62|34.01,71.93
Rosa Zarate|1100|0.33,-79.47
Izberbash|508|42.57,47.88
Kaarst|317|51.23,6.62
Garça|14|-22.21,-49.66
Luobei|22|47.58,130.81
El Dorado Hills|79|38.69,-121.08
Katanda|905|-0.83,29.36
Nueve de Julio|514|-35.44,-60.88
Sumoto|209|34.34,134.89
Kamikoizumi|749|36.26,139.43
Balad|1247|34.01,44.15
Tieqiao|1|31.04,108.13
Barreiros|187|-8.82,-35.19
Danville|644|36.59,-79.40
Pratāpgarh|94|24.03,74.78
Al Jawf|2147|24.20,23.29
Dhāka|183|26.67,85.17
Saint-Eustache|173|45.56,-73.91
Azilal|1114|31.96,-6.57
Kannad|13|20.26,75.14
Smara|2196|26.74,-11.67
Guaraciaba do Norte|122|-4.17,-40.75
Zhovti Vody|329|48.35,33.50
Zainsk|261|55.32,52.07
Tuntum|343|-5.26,-44.65
Lebowakgomo|940|-24.31,29.50
Belleville|113|38.52,-89.98
Ohrid|2197|41.12,20.80
Ramsgate|30|51.34,1.42
Wangyuan|40|38.38,106.27
Linden|914|40.62,-74.24
Nāthdwāra|94|24.94,73.82
Rujewa|554|-8.70,34.38
Moorhead|697|46.87,-96.77
Maquela do Zombo|834|-6.06,15.11
Gutao|56|37.20,112.18
Iten|2198|0.67,35.51
Arkalyk|1125|50.25,66.90
Varash|1024|51.34,25.86
Kapsabet|2199|0.20,35.10
Montenegro|870|4.57,-75.75
Abdu Rahiman Nagar|369|11.07,75.94
Chepén|304|-7.22,-79.42
Golāghāt|334|26.51,93.96
Eberswalde|1212|52.83,13.82
Maragondon|345|14.27,120.74
Bautzen|530|51.18,14.43
Manica|681|-18.93,32.88
Lajedo|187|-8.66,-36.32
Desio|235|45.62,9.20
Jhingergācha|214|23.11,89.09
Qiryat Yam|908|32.85,35.07
Borlänge|2200|60.49,15.44
Stretford|30|53.45,-2.32
Brea|79|33.92,-117.90
Lemgo|317|52.03,8.90
Kikinda|1108|45.83,20.47
Gori|2201|41.99,44.11
Rompin|750|2.71,102.50
Orange|51|-33.28,149.10
Tromsø|2202|69.65,18.96
Ban Phaeo|1828|13.59,100.11
Eldorado do Sul|217|-30.08,-51.62
Coburg|213|50.26,10.96
Shonē|1199|7.13,37.95
Riverton|1107|40.52,-111.94
Prescott|188|34.54,-112.47
Tres Cantos|89|40.60,-3.71
Ihosy|2203|-22.40,46.13
Besni|890|37.69,37.86
Kekri|94|25.97,75.15
Cuímba|1088|-6.12,14.62
Ocosingo|503|16.91,-92.09
Barauli|183|26.38,84.59
Aracataca|594|10.59,-74.19
Bitkine|2037|11.98,18.21
Karlovac|2204|45.49,15.55
Mount Laurel|914|39.93,-74.89
Carmen De La Legua Reynoso|266|-12.05,-77.10
Gujō|708|35.74,136.96
San Donà di Piave|978|45.63,12.57
Quxu|365|29.36,90.73
Sijung|1126|41.08,126.38
Guaduas|465|5.07,-74.59
Laatzen|580|52.32,9.80
Yinggen|97|19.04,109.84
Tadjenanet|1925|36.12,5.99
La Orotava|739|28.39,-16.52
Yurimaguas|742|-5.90,-76.12
Bloléquin|1025|6.57,-8.00
Kirkkonummi|460|60.12,24.44
Santa Rosa|898|-3.46,-79.96
Mahē|369|11.70,75.53
Sali|851|14.44,-17.02
Tullus|529|11.09,24.53
Wuduan|28|34.57,117.10
Diamond Harbour|65|22.19,88.19
Cañuelas|514|-35.05,-58.76
Porto de Moz|215|-1.75,-52.24
Kitaibaraki|946|36.79,140.75
Timmins|103|48.47,-81.33
Köniz|1494|46.92,7.41
Sūrampatti|64|11.33,77.71
The Colony|131|33.09,-96.89
Lago Norte|137|-15.74,-47.86
Lesozavodsk|502|45.47,133.40
Paiçandu|156|-23.46,-52.05
Bāghpat|102|28.94,77.22
Ndera|289|-1.95,30.17
Manassas|644|38.75,-77.48
Brentwood|441|36.03,-86.78
Tiancheng|1|30.87,108.37
Bar Bigha|183|25.22,85.73
Nārāyanpet|42|16.75,77.50
Torres|217|-29.34,-49.73
Borba|135|-4.39,-59.59
Ascoli Piceno|1688|42.85,13.57
Manjo|239|4.84,9.82
Pueblo Nuevo El Chivo|174|8.96,-71.61
Požarevac|253|44.62,21.19
Khambhāliya|45|22.21,69.65
Denia|382|38.84,0.11
Shādegān|378|30.65,48.66
Urmston|30|53.45,-2.35
Biak|698|-1.18,136.08
Teboulba|1658|35.64,10.97
Dzhankoy|808|45.71,34.39
Linshi|1|29.67,107.19
Amarante do Maranhão|343|-5.57,-46.74
Lubero|905|-0.16,29.24
Álimos|457|37.91,23.72
Diwek|95|-7.58,112.23
Faenza|721|44.29,11.88
Bilāra|94|26.18,73.71
Dover|30|51.13,1.31
Taman Greenwood|380|3.23,101.70
Dreieich|469|50.02,8.70
Westfield|466|42.13,-72.75
Tatkon|787|24.68,95.07
Evere|319|50.87,4.40
Castro|1012|-42.47,-73.77
Korenovsk|357|45.47,39.45
Dasht-e Qal‘ah|1915|37.15,69.44
Missérété|965|6.56,2.59
Úcua|468|-8.65,14.16
Shiji|28|34.20,118.48
Schorndorf|497|48.81,9.53
Irbit|216|57.67,63.07
Uryupinsk|321|50.81,42.01
Cotuí|2205|19.05,-70.15
Saint-Priest|572|45.70,4.94
Santa Maria de Jetibá|574|-20.03,-40.74
Tazoult-Lambese|896|35.48,6.26
Sorel-Tracy|173|46.04,-73.11
Rosny-sous-Bois|141|48.87,2.50
Kyshtym|272|55.72,60.55
Gay|531|51.47,58.45
Landau in der Pfalz|1080|49.20,8.12
Marovoay|975|-16.11,46.64
Trikonavattam|369|8.89,76.67
Shakhtinsk|595|49.71,72.59
Barda|2206|40.38,47.13
Ceres|61|-33.37,19.31
Cariaco|705|10.50,-63.55
Rājgīr|183|25.03,85.42
Kudappanakkunnu|369|8.55,76.96
Naliang|47|21.67,107.87
Dunyapur|11|29.80,71.74
Baihua|2|29.09,104.61
Niakoul Rab|115|14.78,-17.27
Hutchinson|719|38.06,-97.93
Leominster|466|42.53,-71.76
Bang Bua Thong|991|13.92,100.42
Catonsville|517|39.27,-76.73
Kurobe-shi|693|36.90,137.45
Câmpina|1226|45.13,25.73
Slobozia|2207|44.56,27.36
Hicksville|31|40.77,-73.53
Bartlett|113|42.00,-88.19
Komono|869|35.00,136.52
Mankesim|1119|5.27,-1.02
Jordan|1931|22.31,114.17
Paithan|13|19.48,75.39
Ruteng|619|-8.61,120.46
Manicaragua|1002|22.15,-79.98
Redcliff|1313|-19.03,29.78
Akanda|373|0.61,9.33
Amancio|1143|20.83,-77.58
Mission|459|49.13,-122.30
Auxerre|1305|47.80,3.57
Barra dos Coqueiros|455|-10.91,-37.04
Heinsberg|317|51.06,6.10
San Vicente|2208|13.64,-88.78
Pyt-Yakh|877|60.75,72.86
Buffalo Grove|113|42.15,-87.96
Kodīnar|45|20.79,70.70
Salima|294|-13.78,34.46
Pīleru|177|13.66,78.94
Guye|49|39.74,118.45
Urus-Martan|883|43.13,45.54
Woonsocket|1195|42.00,-71.51
Sidi Yahia El Gharb|186|34.30,-6.30
Ibara|427|34.60,133.47
Comalcalco|775|18.26,-93.22
Shāhīn Dezh|523|36.68,46.57
Lokeren|563|51.10,3.99
Hiré|927|6.19,-5.29
Yaţţā|1300|31.45,35.09
Tine Biougra|436|30.21,-9.38
Istālif|69|34.83,69.08
Xinglong|1|30.66,109.45
Djugu|713|1.92,30.50
Vasto|1511|42.11,14.71
Shirone|393|37.76,139.02
Wilrijk|563|51.17,4.40
Dolo|637|13.50,39.64
Nebbi|1237|2.48,31.09
Salon-de-Provence|362|43.64,5.09
Lyudinovo|802|53.87,34.45
Tortuguitas|514|-34.48,-58.75
Amami|511|28.38,129.49
Bugojno|437|44.06,17.45
Pugachëv|374|52.02,48.80
Edmonds|399|47.81,-122.38
Geidam|1471|12.89,11.93
Naze|511|28.37,129.48
Higuerote|757|10.48,-66.10
Laisu|1|29.27,105.78
Cuilapa|2135|14.28,-90.30
Pirāyiri|369|10.77,76.63
Socorro|14|-22.59,-46.53
Coity|752|51.52,-3.56
Newburn|30|54.99,-1.74
Dogbo|2209|6.80,1.78
Rāmganj Mandi|94|24.65,75.94
Chengxi|1|30.21,107.26
Massiogo|783|10.31,-6.11
Marana|188|32.44,-111.23
Colinas|343|-6.03,-44.25
Welisara|473|7.03,79.90
Zelenokumsk|664|44.41,43.88
Shamkhir|2210|40.83,46.02
Vaijāpur|13|19.93,74.73
Shelton|1357|41.32,-73.09
Greenock|489|55.95,-4.76
Bury St Edmunds|30|52.25,0.71
Masantol|607|14.90,120.71
Bridgwater|30|51.13,-3.00
Huizen|418|52.30,5.24
Seevetal|580|53.40,9.97
Hatfield|30|51.76,-0.22
Draa el Mizan|1590|36.54,3.83
Curuçá|215|-0.73,-47.85
Kannamangalam|369|11.08,75.99
Cedar Falls|1115|42.53,-92.45
Viborg|909|56.45,9.40
Shubrākhīt|846|31.03,30.71
Saundatti|33|15.77,75.12
Chongxing|40|38.03,106.30
Wunstorf|580|52.42,9.44
Bronkhorstspruit|26|-25.81,28.74
Constitución|1171|-35.33,-72.41
Yomitan|852|26.40,127.75
Aghjabadi|2211|40.05,47.46
Gebre Guracha|638|9.80,38.40
São Fidélis|43|-21.65,-41.75
Raḩīmah|259|26.71,50.06
Madīnat Wādī an Naţrūn|846|30.38,30.35
Beverly|466|42.56,-70.88
Leinfelden-Echterdingen|497|48.69,9.17
Jaggayyapeta|177|16.89,80.10
Żyrardów|178|52.05,20.45
Naryn|2212|41.43,76.00
Poti|2213|42.14,41.67
Peddapalli|42|18.61,79.37
Dhupgāri|65|26.59,89.01
Triprangod|369|10.84,75.95
Königswinter|317|50.68,7.19
University|322|28.07,-82.44
Coppell|131|32.95,-97.02
Timizart|1590|36.80,4.27
Tagbina|860|8.45,126.17
Villarrica|2214|-25.75,-56.44
Valentín Alsina|514|-34.67,-58.41
Tecuci|1102|45.85,27.43
Sehwan|17|26.42,67.86
Santo António dos Olivais|1391|40.22,-8.41
Findlay|346|41.04,-83.65
Mitsukaidō|946|36.02,139.98
Dzerzhinskiy|1027|55.63,37.84
Wokingham|30|51.41,-0.84
Saint-Germain-en-Laye|141|48.90,2.09
Basankusu|641|1.22,19.80
Shinjō|1006|38.76,140.30
Mirzāpur|20|24.10,90.10
Toritama|187|-8.01,-36.06
Sesimbra|1520|38.44,-9.10
Or Yehuda|665|32.03,34.85
Bensheim|469|49.68,8.62
Paraguaçu Paulista|14|-22.41,-50.58
Xunsi|2|28.10,104.56
Campbell|79|37.29,-121.95
Capannori|756|43.84,10.57
Baisheng|1|29.81,107.39
Chākan|13|18.76,73.86
Washuk|201|27.73,64.81
Jiguaní|1189|20.37,-76.43
Juína|495|-11.42,-58.75
Unzen|702|32.77,130.25
Tebesbest|1373|33.12,6.08
Alcantarilla|621|37.97,-1.22
Ipu|122|-4.32,-40.71
Goianésia do Pará|215|-3.84,-49.10
Liwonde|353|-15.07,35.23
Dungu|1864|-3.62,18.85
Taounate|279|34.54,-4.64
Nong Khae|1873|14.34,100.87
Malilipot|1203|13.32,123.74
Ishaka|1090|-0.54,30.14
Al Quşayr|402|34.51,36.58
Lake Ridge|644|38.69,-77.30
Bharthana|102|26.75,79.22
Burke|644|38.79,-77.27
Merano|1501|46.67,11.16
Mankato|697|44.16,-94.01
Chunggang|1126|41.78,126.87
Vaukavysk|759|53.16,24.45
Birsk|293|55.42,55.54
Chisankane|136|-15.48,28.35
La Unión|123|4.53,-76.10
Tuxiang|1|30.71,109.16
Bazar-Korgon|1489|41.04,72.75
Annandale|644|38.83,-77.20
Bastia|2027|42.70,9.45
Strawberry Hill|459|49.13,-122.88
Welling|30|51.46,0.11
Covington|490|39.08,-84.51
Bou Ismaïl|1942|36.64,2.69
Peachtree Corners|584|33.97,-84.22
Rio Real|111|-11.48,-37.93
Patti|191|31.28,74.86
South Valley|532|35.01,-106.68
Val-des-Arbres|173|45.60,-73.68
Sengkurong|1912|4.88,114.83
Esperantina|363|-3.90,-42.23
Ormond Beach|322|29.29,-81.06
Pocito|1438|-31.68,-68.58
Jalārpet|64|12.57,78.57
Buco Zau|543|-4.77,12.55
Ilkeston|30|52.97,-1.31
Völklingen|1217|49.25,6.86
Trowbridge|30|51.32,-2.21
Balaka|353|-14.98,34.96
Carrollwood Village|322|28.07,-82.52
Nanmen|1|30.96,108.24
Huntsville|131|30.72,-95.55
Baihe|1|31.26,108.46
Ciudad Constitución|1003|25.03,-111.66
Loma Bonita|988|18.11,-95.88
Beringen|563|51.05,5.23
Marseille 01|362|43.30,5.38
Świnoujście|720|53.91,14.25
Germering|213|48.13,11.38
Bishops Stortford|30|51.87,0.16
Gerona|607|15.61,120.60
São Gotardo|110|-19.31,-46.05
Hadong|316|35.07,127.75
Muaná|215|-1.53,-49.22
Várzea Alegre|122|-6.79,-39.30
Lugulu|1833|0.39,34.30
Ka'ersai|75|37.48,79.60
Stittsville|103|45.25,-75.92
Prescot|30|53.43,-2.80
Fredericia|1224|55.57,9.75
Frolovo|321|49.77,43.65
Meftah|818|36.62,3.22
Borken|317|51.84,6.86
Sakhipur|20|24.32,90.17
Machadinho d'Oeste|546|-9.44,-61.98
Gremda|918|34.79,10.72
Naushahra Virkan|11|31.96,73.97
Sirinhaém|187|-8.59,-35.12
Buchholz in der Nordheide|580|53.33,9.87
Samal|607|14.77,120.54
Tālcher|267|20.95,85.23
Minamiashigara|81|35.32,139.11
Uruaçu|208|-14.52,-49.14
Tumba|210|59.20,17.83
Anyuan|72|34.88,105.28
Mozdok|865|43.74,44.65
Manurewa|203|-37.02,174.88
Ancud|1012|-41.87,-73.82
Turaif|1355|31.67,38.66
Thottada|369|11.84,75.42
Kalliyoor|369|8.43,77.01
Sumter|1379|33.92,-80.34
Arantāngi|64|10.17,78.99
Vangaindrano|2215|-23.35,47.60
Annapolis|517|38.98,-76.49
Mboro|851|15.14,-16.89
Shepetivka|931|50.18,27.07
Zé Doca|343|-3.27,-45.66
Kitob|923|39.12,66.89
Sinjai|220|-5.12,120.25
Oranienburg|1212|52.75,13.25
Hondomachi-hondo|420|32.46,130.17
Quincy|113|39.94,-91.41
Wilkes-Barre|198|41.25,-75.88
Edremit|1033|39.60,27.02
Swords|318|53.46,-6.22
Lodi|235|45.31,9.50
Kannabechō-yahiro|274|34.56,133.42
Itoigawa|393|37.03,137.85
Gönen|1033|40.10,27.65
Pánuco|670|22.05,-98.18
Pariaguán|386|8.84,-64.71
Eisenach|1099|50.98,10.32
Souma|818|36.52,2.91
La Puente|79|34.02,-117.95
Carcar|333|10.11,123.64
Sète|582|43.40,3.69
Kingswood|30|51.45,-2.51
Khūrmūj|1278|28.65,51.38
Athiyannur|369|8.39,77.06
Ipiaú|111|-14.13,-39.74
Kansanshi|875|-12.10,26.43
Tiel|1238|51.89,5.43
Icchannūr|369|11.36,75.78
Agano|393|37.84,139.22
Ouled Moussa|1999|36.68,3.37
Yelizovo|1223|53.19,158.38
Xili|4|22.59,113.95
Holyoke|466|42.20,-72.62
Patulul|1784|14.42,-91.16
Bolesławiec|449|51.26,15.57
Itabaianinha|455|-11.27,-37.79
Pirot|253|43.15,22.59
Khawr Fakkān|171|25.33,56.34
Ouesso|2216|1.61,16.05
Sherman|131|33.64,-96.61
Sherghāti|183|24.56,84.79
Bouznika|82|33.79,-7.16
Bhādra|94|29.10,75.17
Anglet|963|43.49,-1.52
Savelugu|629|9.62,-0.83
Sighetu Marmaţiei|1572|47.93,23.89
Rødovre|285|55.68,12.45
Puteaux|141|48.88,2.24
Jhajha|183|24.77,86.38
Cheorwon|814|38.21,127.22
Katō|209|34.92,135.03
Santa Rita do Sapucaí|110|-22.25,-45.70
Goose Creek|1379|32.98,-80.03
Acacías|837|3.99,-73.76
Ghātsīla|238|22.59,86.48
Carrizal|757|10.35,-66.99
Pontian Besar|367|1.51,103.38
Luolong|2|28.81,104.90
Río Blanco|670|18.83,-97.16
Lorica|599|9.24,-75.81
Guimarães|1187|41.44,-8.30
Yirga Ch’efē|1142|6.17,38.20
Butha-Buthe|2217|-28.77,28.25
Dharmanagar|712|24.37,92.17
Méhana|2218|14.39,1.13
Kayalpattinam|64|8.57,78.12
Remanso|111|-9.62,-42.08
Le Lamentin|1687|14.61,-61.00
Nowgong|148|25.06,79.44
Pinneberg|995|53.66,9.80
Oliveira|110|-20.70,-44.83
Ōzu|583|33.50,132.55
Sciacca|471|37.51,13.08
Savanūr|33|14.97,75.34
Maplewood|697|44.95,-93.00
Bosconia|601|9.97,-73.89
Nailā|315|22.02,82.57
Ancaster|103|43.22,-79.99
Streamwood|113|42.03,-88.18
Fitchburg|466|42.58,-71.80
Nannambra|369|10.99,75.91
Lordegān|1450|31.51,50.83
Corbeil-Essonnes|141|48.61,2.49
Mai Dịch|34|21.03,105.78
Gaurnadi|1152|22.97,90.22
Harderwijk|1238|52.34,5.62
Cascina|756|43.68,10.55
Antsohihy|2219|-14.88,47.99
Hilton Head Island|1379|32.19,-80.74
Manapparai|64|10.61,78.43
Boyampālaiyam|64|11.15,77.35
Yabrūd|1558|33.97,36.66
Bedelē|638|8.46,36.35
Kālia|214|23.04,89.63
Přerov|1622|49.46,17.45
Djenné|1208|13.91,-4.55
Mukdahan|2220|16.55,104.72
La Quinta|79|33.66,-116.31
Buzi|35|24.21,120.57
Apsheronsk|357|44.46,39.73
Kallakkurichchi|64|11.74,78.96
Kulathummal|369|8.51,77.08
Ara-dong|604|33.47,126.53
Crystal Lake|113|42.24,-88.32
Kanegusuku|852|26.20,127.73
Rantepao|220|-2.97,119.90
Ettumānūr|369|9.67,76.56
Ghātampur|102|26.15,80.17
Hagerstown|517|39.64,-77.72
Sihu|28|34.63,117.97
San Gabriel|79|34.10,-118.11
Al Mijlad|1577|11.03,27.73
Channarāyapatna|33|12.91,76.39
Akivīdu|177|16.58,81.38
Apia|2221|-13.83,-171.77
Garango|1640|11.80,-0.55
Woodstock|103|43.13,-80.75
Reuleuet|953|5.22,96.28
Alexandria|2222|43.98,25.33
Paris 06 Luxembourg|141|48.85,2.33
Bol'šoj Kamen'|502|43.11,132.35
Pyu|1020|18.48,96.44
Alta Gracia|143|-31.65,-64.43
Yambio|2223|4.57,28.39
Kovvūr|177|17.02,81.73
Jacarezinho|156|-23.16,-49.97
Hickory|347|35.73,-81.34
Mutang|97|19.81,109.35
Bentung|548|3.53,101.90
Beverly Cove|466|42.55,-70.85
Almenara|110|-16.18,-40.69
Vellakkovil|64|10.95,77.71
Pat Heung|907|22.45,114.09
Buritis|546|-10.21,-63.83
Winter Garden|322|28.57,-81.59
Carol Stream|113|41.91,-88.13
Nowa Sól|1519|51.80,15.72
Bougadoum|1958|15.87,-7.37
Kirambo|1256|-2.32,29.14
Inhambupe|111|-11.78,-38.35
Sabalgarh|148|26.25,77.41
Bhālki|33|18.04,77.21
Shiwan|47|21.75,109.20
Molina|1171|-35.11,-71.28
Ngaoundal|1031|6.50,13.27
Yuntai|1|30.14,107.20
Pirna|530|50.96,13.94
Kayan|68|16.91,96.56
Haugesund|1338|59.41,5.27
Aurich|580|53.47,7.48
Kāttipparutti|369|10.87,76.05
Tarawa|2224|1.33,172.98
Talas|2225|42.52,72.24
Mirny|1041|62.54,113.96
Shamakhi|2226|40.63,48.64
Ampana|731|-0.87,121.58
Murtajāpur|13|20.73,77.37
Peringathur|369|11.71,75.59
Autazes|135|-3.58,-59.13
Bébédja|1843|8.68,16.57
Solan|1250|30.91,77.11
Pereslavl’-Zalesskiy|499|56.74,38.86
Durazno|2227|-33.38,-56.52
Mamatid|345|14.23,121.16
Anfu|1|29.36,105.47
Arawa|2228|-6.23,155.57
Rouached|1925|36.46,6.04
Warren|346|41.24,-80.82
Ampanihy|1233|-24.69,44.75
Saḩāb|251|31.87,36.00
Marcianise|349|41.03,14.30
Nādāpuram|369|11.68,75.65
Pärnu|2229|58.39,24.50
Mingguang|48|25.49,98.54
Santa Rosalía de Camargo|211|27.68,-105.17
Gursahāiganj|102|27.12,79.73
Nürtingen|497|48.63,9.34
Kirchheim unter Teck|497|48.65,9.45
Bilychi|99|50.47,30.35
Tosno|1689|59.54,30.88
Maihar|148|24.27,80.76
Marlboro|914|40.32,-74.25
Soe|619|-9.86,124.28
San Javier|1171|-35.60,-71.73
Nanshu|27|37.02,120.34
Puerto Real|444|36.53,-6.19
Salinas|110|-16.17,-42.29
Juwana|179|-6.71,111.15
Ban Na|2230|17.02,99.73
Capacho Nuevo|894|7.82,-72.31
Rāvar|522|31.27,56.81
Aldershot|30|51.25,-0.76
Bantvāl|33|12.89,75.03
Ndop|683|5.99,10.44
Dohazāri|77|22.16,92.07
Had Soualem|82|33.42,-7.85
Åsane|885|60.47,5.33
Dongyang|1|29.83,106.45
Cifuentes|1002|22.65,-80.05
Gourcy|1483|13.21,-2.36
Plasencia|1345|40.03,-6.09
Pallipalayam|64|11.37,77.76
Héliopolis|1504|36.50,7.44
Cihuatlán|219|19.24,-104.57
Tucumã|215|-6.75,-51.16
Gramado|217|-29.38,-50.87
Vargem Grande do Sul|14|-21.83,-46.89
Szigetszentmiklós|1836|47.34,19.04
Guarda|2231|40.54,-7.27
Mapusa|1607|15.59,73.81
Vernon|459|50.27,-119.27
Balzar|109|-1.37,-79.91
Luga|1689|58.74,29.85
Tāki|65|22.59,88.93
Akalkot|13|17.53,76.21
Chiredzi|1682|-21.05,31.67
Maştağa|128|40.53,50.01
Nyaungdon|1035|17.04,95.64
Kasumigaura|946|36.15,140.25
Kashira|1027|54.85,38.18
Khairpur|17|28.06,69.70
Teaneck|914|40.90,-74.02
São Paulo de Olivença|135|-3.38,-68.87
Nibong Tebal|1065|5.17,100.48
Pénjamo|197|20.43,-101.72
San Juan del Cesar|1201|10.77,-73.00
Daxing|1|29.56,106.16
Maner|183|25.65,84.87
Zugdidi|2213|42.51,41.87
Calexico|79|32.68,-115.50
Mālūr|33|13.00,77.94
Sasayama|209|35.07,135.22
Świdnik|809|51.22,22.70
Blanes|182|41.67,2.79
Corfu|2232|39.62,19.92
Korkino|272|54.89,61.39
Curitibanos|456|-27.28,-50.58
Bakhri|183|25.60,86.26
Kópavogur|1514|64.11,-21.91
Mayyanād|369|8.84,76.65
Túquerres|728|1.09,-77.62
Mappilaiurani|64|8.84,78.14
Mahanoro|795|-19.90,48.80
Kidal|2233|18.44,1.41
Villa Altagracia|1330|18.67,-70.17
Florence|1110|34.80,-87.68
Raub|548|3.79,101.86
San Pedro Sacatepéquez|1662|14.97,-91.76
Ţubarjal|1455|30.50,38.22
Melur|64|10.03,78.34
Huejutla de Reyes|981|21.14,-98.42
Tatsunochō-tominaga|209|34.86,134.55
Káto Lakatámeia|1158|35.12,33.33
Charlottenlund|285|55.75,12.57
Ballerup|285|55.73,12.36
Bloxwich|30|52.62,-2.00
Pekan Bahapal|119|3.11,99.17
Hāsimāra|65|26.75,89.35
Sathupalli|42|17.25,80.87
Nowshahr|985|36.65,51.50
Lisakovsk|1125|52.54,62.50
Imzouren|309|35.15,-3.85
Bukit Gambir|367|2.21,102.65
Bangsar|223|3.13,101.67
Bandar Tun Hussein Onn|380|3.05,101.76
Taman Sri Sinar|223|3.19,101.65
Chari̇̄koṭ|226|27.67,86.05
Choa Saidan Shah|11|32.72,72.99
Chak|17|27.86,68.83
Yagry|782|64.59,39.81
Langepas|877|61.25,75.21
Njala|1047|8.23,-12.02
Namanyere|871|-7.52,31.05
Mlowo|1097|-9.00,32.98
Mapinga|962|-6.60,39.07
Geiro|623|-6.15,36.87
Dumila|623|-6.38,37.34
Uchqŭrghon Shahri|430|41.11,72.08
Güiria|705|10.58,-62.30
Istok|2104|42.78,20.49
Gangtou|28|34.32,118.21
Kagano|1256|-2.34,29.09
Granadilla de Abona|739|28.12,-16.58
Shwenatha|68|16.99,96.16
Pūranpur|102|28.51,80.15
Sama|944|43.30,-5.68
Shakopee|697|44.80,-93.53
Trenque Lauquen|514|-35.97,-62.73
Chrzanów|385|50.14,19.40
Pojuca|111|-12.43,-38.33
Aklūj|13|17.89,75.02
San Andrés Cholula|180|19.05,-98.30
Chascomús|514|-35.58,-58.01
Massakory|2234|13.00,15.73
Segovia|147|7.08,-74.70
Tighenif|1573|35.42,0.33
Kyaukme|1200|22.54,97.03
Bānsi|102|27.18,82.93
Cantù|235|45.74,9.13
Đan Phượng|34|21.09,105.66
Zhaojia|1|31.08,108.41
Shuanghuai|1|30.18,106.56
Kampong Pangkal Kalong|528|5.92,102.22
Billerica|466|42.56,-71.27
Norwich|1357|41.52,-72.08
Mingshan|1|29.88,107.70
Ofaqim|1057|31.31,34.62
Écija|444|37.54,-5.08
Kord Kūy|1016|36.79,54.11
Uray|877|60.13,64.79
Bīlāspur|102|28.89,79.27
Vadavalli|64|11.02,76.90
Minawa|81|35.52,139.32
Chenshi|1|29.31,105.99
Colniza|495|-9.41,-59.02
Thakurdwara|102|29.19,78.86
Kīsh|777|26.56,54.02
Boa Esperança|110|-21.09,-45.57
Alexeyevka|794|50.63,38.69
Garges-lès-Gonesse|141|48.97,2.40
Vic|182|41.93,2.25
Zvolen|1807|48.57,19.15
Sŭngho 1-tong|90|38.99,125.98
Roanne|572|46.04,4.07
Rajapolah|114|-7.22,108.19
Amherst|466|42.37,-72.52
Hückelhoven|317|51.06,6.23
Duncanville|131|32.65,-96.91
New Berlin|534|42.98,-88.11
Marlborough|466|42.35,-71.55
Espírito Santo do Pinhal|14|-22.20,-46.75
Oakley|79|38.00,-121.71
Xicotepec de Juárez|180|20.28,-97.96
Villamontes|1310|-21.26,-63.47
Corozal|924|9.32,-75.29
Amudālavalasa|177|18.41,83.90
Vyāra|45|21.11,73.39
Sanjiang|1|28.94,106.71
Shu|766|43.61,73.76
Santa Maria da Vitória|111|-13.39,-44.20
Umi|194|33.57,130.51
Chenghai|48|26.46,100.68
Lancaster|346|39.71,-82.60
Fondi|130|41.36,13.43
Kristianstad|761|56.03,14.15
Huaquillas|898|-3.48,-80.23
Hwange|2235|-18.36,26.50
Beni Saf|1845|35.30,-1.38
North Shields|30|55.02,-1.45
Taal|345|13.88,120.92
El Hadjira|1266|32.61,5.51
Bhavāni|64|11.45,77.68
Knurów|901|50.22,18.65
Dachau|213|48.26,11.43
Baojia|1|29.44,108.31
Rozzano|235|45.38,9.16
Halberstadt|1021|51.90,11.06
Svetlograd|664|45.33,42.86
Shepherds Bush|30|51.51,-0.22
Romeoville|113|41.65,-88.09
Samālkha|232|29.24,77.01
Paraíso|2236|9.84,-83.87
Montclair|914|40.83,-74.21
Jaen|607|15.33,120.92
Savigny-sur-Orge|141|48.68,2.35
Qal‘at Şāliḩ|833|31.53,47.29
Morohongō|243|35.94,139.30
Liji|28|33.77,117.78
Sanok|1169|49.56,22.21
Gorod Shebekino|794|50.42,36.92
Çatalca|6|41.14,28.46
Maarssen|743|52.14,5.04
Djapadji|729|5.29,-6.82
Porsa|148|26.67,78.37
Kadungalūr|369|10.09,76.32
Meridian|1332|32.36,-88.70
Puyallup|399|47.19,-122.29
Camiling|607|15.69,120.41
Duaca|262|10.29,-69.16
Shichuan|1|29.77,106.82
Dakoro|762|14.51,6.76
Huixian Chengguanzhen|72|33.77,106.08
Hinigaran|620|10.27,122.85
Kétou|2099|7.36,2.60
Capelinha|110|-17.69,-42.52
Bang Lamung|1098|13.05,100.93
Mangalia|849|43.82,28.58
Despatch|305|-33.80,25.46
Ambatofinandrahana|2185|-20.55,46.80
Zacatecoluca|2237|13.51,-88.87
Afşin|738|38.25,36.91
Tamba-Sasayama|209|35.07,135.22
Umán|273|20.88,-89.75
Custódia|187|-8.09,-37.64
Bera|409|24.08,89.63
Robit|627|9.99,39.90
Lumut|410|4.23,100.63
Uzumlu|1342|39.71,39.70
Dimona|1057|31.07,35.03
Metlili Chaamba|1376|32.27,3.63
Kālappatti|64|11.08,77.04
Anandpur|267|21.21,86.12
Kehl|497|48.57,7.82
Senekal|539|-28.32,27.62
Chaklāsi|45|22.65,72.94
Nalayh|375|47.77,107.28
Myrhorod|920|49.96,33.61
Benoa|450|-8.75,115.22
Afuá|215|-0.16,-50.39
Nuevo San Carlos|1678|14.59,-91.69
Rādhanpur|45|23.83,71.60
Neumarkt in der Oberpfalz|213|49.28,11.46
Murshidābād|65|24.18,88.27
Woburn|466|42.48,-71.15
Riacho Fundo|137|-15.88,-48.02
Mettmann|317|51.25,6.98
San Clemente|1171|-35.54,-71.49
Manakunnam|369|9.89,76.37
Vyatskiye Polyany|588|56.23,51.06
Bhachāu|45|23.30,70.34
Boldumsaz|1156|42.13,59.67
Jalālābād|191|30.61,74.26
Araquari|456|-26.37,-48.72
Löhne|317|52.19,8.69
Bremerton|399|47.57,-122.63
Livry-Gargan|141|48.92,2.54
Épinal|930|48.18,6.45
Farīmān|132|35.71,59.85
Kurinjippādi|64|11.55,79.59
Leslie|747|-26.37,28.92
São Gonçalo dos Campos|111|-12.43,-38.95
Karasu Mahallesi|902|41.07,30.79
Presidente Epitácio|14|-21.76,-52.12
Tarutung|119|2.01,98.97
Itápolis|14|-21.60,-48.81
Sabaneta|718|8.75,-69.93
Kamp-Lintfort|317|51.50,6.55
Hallandale Beach|322|25.98,-80.15
Dilbeek|563|50.85,4.26
Büzmeýin|314|38.05,58.20
Óc Eo|633|10.24,105.16
Tavda|216|58.04,65.27
Clovis|532|34.40,-103.21
Hamanoichi|511|31.72,130.73
Mibu|577|36.42,139.80
Weslaco|131|26.16,-97.99
San Fernando de Henares|89|40.42,-3.53
Cape Girardeau|616|37.31,-89.52
Líbano|562|4.92,-75.06
Umm Ghuwaylīnah|2238|25.59,51.15
Bullhead City|188|35.15,-114.57
Tây Tựu|34|21.07,105.73
Andilamena|1952|-17.01,48.57
Mehendiganj|1152|22.82,90.53
Ermesinde|994|41.22,-8.55
Lương Bằng|1516|20.74,106.06
Téra|2218|14.01,0.75
Yesan|461|36.68,126.84
Wiradesa|179|-6.89,109.62
North Fort Myers|322|26.67,-81.88
Mörön|2239|49.63,100.16
Dover|1844|39.16,-75.52
Wenquan|1|31.36,108.52
Nejo|638|9.50,35.50
Asaita|2086|11.57,41.44
Chelsea|466|42.39,-71.03
San Pascual|345|13.81,121.02
Grove City|346|39.88,-83.09
Bor|253|44.07,22.10
Bowmanville|103|43.92,-78.68
Keat Hong Village|52|1.38,103.74
Changyŏn|1083|38.25,125.10
Fatick|2240|14.33,-16.41
San Martín|2107|13.78,-88.92
Guáimaro|789|21.05,-77.35
Saint-Ouen|141|48.91,2.33
Gondola|681|-19.09,33.65
Sedam|33|17.18,77.29
Zhuyuan|1|31.30,109.26
José de Freitas|363|-4.76,-42.58
Chhāgalnāiya|77|23.02,91.51
Kuala Kangsar|410|4.77,100.93
Vādāsinor|45|22.96,73.34
Roi Et|2241|16.06,103.65
Amambai|351|-23.10,-55.23
Mentiri|1912|4.97,115.02
Phú Thương|34|21.09,105.81
Kirov|802|54.07,34.30
Bodrum|1664|37.04,27.43
Rosário do Sul|217|-30.26,-54.91
Jisr ash Shughūr|1453|35.81,36.32
Xilinji|22|52.99,123.24
Princeton|322|25.54,-80.41
Kampli|33|15.41,76.60
Kāro|238|23.79,85.98
Cacuso|642|-9.42,15.75
Sipitang|593|5.08,115.55
Tetu|1762|-0.43,36.92
Bom Jardim|187|-7.80,-35.59
Tirkadavūr|369|8.92,76.59
Pantubig|607|14.97,120.95
El Abiodh Sidi Cheikh|1715|32.89,0.55
Freital|530|51.00,13.65
Jogbani|183|26.40,87.27
Guaíra|14|-20.32,-48.31
Mangbang|48|24.93,98.67
Wichian Buri|2074|15.66,101.11
Soanierana Ivongo|2160|-16.92,49.58
Hitachiomiya|946|36.56,140.40
Miranda de Ebro|876|42.69,-2.95
Essex|517|39.31,-76.47
Rio Negrinho|456|-26.25,-49.52
Mantua|235|45.16,10.80
Atlantic City|914|39.36,-74.42
Pacifica|79|37.61,-122.49
Rezé|832|47.19,-1.57
San José del Castillo|219|20.51,-103.24
Mūkondapalli|64|12.75,77.80
Talipapa|93|14.69,121.03
Baishikante|75|38.46,77.48
Vyazniki|770|56.24,42.15
Germantown|441|35.09,-89.81
Sirohi|94|24.89,72.85
Ōkawa|194|33.21,130.38
Podilsk|350|47.75,29.53
Pinamar|514|-37.11,-56.87
Chhātak|1036|25.04,91.67
Aroor|369|9.87,76.30
Gümüşhane|2242|40.46,39.47
Bonito|187|-8.47,-35.73
Hasaki|327|35.73,140.83
Los Reyes de Salgado|416|19.59,-102.47
T’īs Isat|627|11.48,37.58
Saña|498|-6.92,-79.58
Yuzhnoural’sk|272|54.45,61.26
Northglenn|425|39.89,-104.99
Heemskerk|418|52.51,4.67
Sultan sa Barongis|252|6.80,124.64
Ocozocoautla de Espinosa|503|16.76,-93.37
Teotônio Vilela|311|-9.91,-36.36
Visconde do Rio Branco|110|-21.01,-42.84
Yalvaç|1257|38.30,31.18
Caibarién|1002|22.52,-79.47
Othukkungal|369|11.03,76.03
Ghosī|102|26.11,83.54
Muravlenko|1569|63.79,74.52
Siegburg|317|50.80,7.21
Manggar|1068|-2.88,108.27
Nguruka|1030|-5.11,31.04
Whampoa|690|22.31,114.19
Sumerpur|94|25.15,73.08
Iwase|946|36.35,140.10
Bizen|427|34.79,134.24
Coram|31|40.87,-73.00
Soria|876|41.76,-2.47
El Meghaïer|2243|33.95,5.92
Möng Yawng|1200|21.18,100.36
Pehowa|232|29.98,76.58
Lalibela|627|12.03,39.05
Yew Tee|52|1.40,103.75
Zaïo|556|34.94,-2.73
Kārakkād|369|10.59,76.04
Higashimatsushima|298|38.41,141.18
Wausau|534|44.96,-89.63
Sremska Mitrovica|1108|44.98,19.61
Nūrpur|102|29.15,78.41
Sakuragawa|946|36.25,140.12
Vichuga|704|57.21,41.93
Rieti|130|42.40,12.86
Bāniyās|636|35.18,35.95
Āstārā|513|38.43,48.87
Es Senia|390|35.65,-0.62
Montigny-le-Bretonneux|141|48.77,2.03
Boucherville|173|45.59,-73.44
Tulsi̇̄pur|1179|28.13,82.30
Jinzhongzi|27|36.33,119.26
Araioses|343|-2.89,-41.90
Venray|1492|51.52,5.97
Talata Mafara|1064|12.57,6.06
Revelganj|183|25.79,84.64
Al Manqaf|480|29.10,48.13
Izobil’nyy|664|45.37,41.71
Metlaoui|1649|34.32,8.40
Hurst|131|32.82,-97.17
Batley|30|53.70,-1.63
Kamar Mushani|11|32.84,71.36
Kaseda-shirakame|511|31.42,130.32
Ibusuki|511|31.23,130.65
Bandar Country Homes|380|3.33,101.53
Cleethorpes|30|53.56,-0.03
Betamcherla|177|15.45,78.15
Belpahar|267|21.82,83.85
Maintal|469|50.15,8.83
Sidi Khaled|1973|34.39,4.99
Minakuchichō-matoba|796|34.97,136.17
Spruce Grove|245|53.53,-113.92
Paracuru|122|-3.41,-39.03
Esperanza|388|27.58,-109.93
Brčko|2244|44.87,18.82
Tambopata|1719|-12.67,-69.36
Shili|72|33.95,105.29
Noisy-le-Sec|141|48.89,2.46
Melun|141|48.55,2.65
Chīka|232|30.05,76.34
Wodonga|53|-36.12,146.89
Paravūr Tekkumbhāgam|369|8.79,76.67
Khao Saming|2245|12.35,102.43
Letpandan|1020|17.79,95.75
São Raimundo Nonato|363|-9.02,-42.70
Pomigliano d'Arco|349|40.91,14.38
Igualada|182|41.58,1.62
Brumadinho|110|-20.14,-44.20
Khwaeng Bang Khae|58|13.69,100.40
St. Thomas|103|42.77,-81.18
Rauma|1734|61.13,21.51
Menzel Temime|1585|36.78,10.99
Bagneux|141|48.80,2.31
Majenang|179|-7.30,108.76
Balu|28|34.19,117.91
Doctor Juan Eulogio Estigarribia|2022|-25.37,-55.70
Ilopango|566|13.70,-89.11
Políchni|850|40.67,22.95
Tuvāgudi|64|10.75,78.82
Marataizes|574|-21.04,-40.82
Yasugichō|1144|35.42,133.24
Dwārka|45|22.24,68.97
Stanton|79|33.80,-117.99
Aţ Ţārif|1735|25.74,32.64
Aksay|290|47.26,39.87
Kampung Setia|380|3.24,101.53
Renyi|1|29.51,105.48
New Badah|17|27.34,68.03
Gongping|1|31.13,109.20
Ikongo|2139|-21.88,47.43
Kotamangalam|369|10.06,76.63
Ilmenau|1099|50.68,10.92
Kātpādi|64|12.97,79.15
Aliamanu / Salt Lakes / Foster Village|780|21.36,-157.92
São Mateus do Maranhão|343|-4.04,-44.48
Rangat|1555|12.51,92.92
Ngororero|1256|-1.86,29.63
Mikołów|901|50.17,18.90
Backnang|497|48.95,9.44
Sagauli|183|26.76,84.74
Skelmersdale|30|53.55,-2.77
Rāhuri|13|19.39,74.65
Charlottetown|2246|46.23,-63.13
Saint-Joseph|1324|-21.38,55.62
Ōmagari|863|39.45,140.48
Chinsali|1670|-10.54,32.08
Lancaster|131|32.59,-96.76
Friendswood|131|29.53,-95.20
Kavadarci|2247|41.43,22.01
Bragado|514|-35.12,-60.49
Chojnice|605|53.70,17.56
Langen|469|49.99,8.67
Nyköping|1879|58.75,17.01
Żary|1519|51.64,15.14
Caeté|110|-19.88,-43.67
Yoshinogawa|955|34.04,134.29
Buaran|179|-7.05,109.55
Beypazarı|84|40.17,31.92
Massy|141|48.73,2.28
Errenteria|790|43.31,-1.90
Hlegu|68|17.10,96.22
Hoogeveen|1865|52.72,6.48
Aweil|878|8.76,27.39
Gummi|1064|12.14,5.12
Sanāwad|148|22.17,76.07
São Francisco do Conde|111|-12.63,-38.68
Fleet|30|51.28,-0.83
Ouro Branco|110|-20.52,-43.69
Nizhneudinsk|491|54.91,99.03
Haguenau|930|48.82,7.79
Kondapalle|177|16.62,80.54
Leningradskaya|357|46.32,39.39
Gainesville|584|34.30,-83.82
São João da Barra|43|-21.64,-41.05
Montrouge|141|48.82,2.31
Warendorf|317|51.95,7.99
The Acreage|322|26.79,-80.27
Nālchiti|1152|22.64,90.27
Wichit|1766|7.89,98.39
Sankt Ingbert|1217|49.28,7.12
Taibao|35|23.46,120.33
Montclair|79|34.08,-117.69
Cumanayagua|1206|22.15,-80.20
Safed|1783|32.96,35.50
Hưng Mỹ|1067|8.90,104.98
Pīrmām|193|36.39,44.20
Yako|1483|12.96,-2.26
Abingdon|30|51.67,-1.28
Nishiwaki|209|34.98,134.97
Barendrecht|364|51.86,4.53
Vetapālem|177|15.79,80.31
Rincón de la Victoria|444|36.72,-4.28
Minas|2248|-34.38,-55.24
Klebang Besar|520|2.22,102.20
Papaya|607|15.32,120.84
Sangariā|94|29.80,74.47
Kailua|780|21.40,-157.74
Marcq-en-Barœul|1029|50.67,3.08
Rock Island|113|41.51,-90.58
Aourir|436|30.49,-9.64
San Antonio|607|14.95,120.09
Kuroishi|882|40.65,140.58
Jalesar|102|27.47,78.30
Kampung Baharu Nilai|750|2.80,101.80
Krian|95|-7.41,112.58
Nattakam|369|9.55,76.51
Melchor Ocampo|189|19.71,-99.14
Geraldton|124|-28.78,114.61
Vitrolles|362|43.46,5.25
Binalbagan|620|10.19,122.86
Whitney|477|36.10,-115.04
São João Batista|456|-27.28,-48.85
Ettlingen|497|48.94,8.41
Draguignan|362|43.54,6.46
Altenburg|1099|50.99,12.44
Bailin|1|28.74,106.46
Pivdennoukrainsk|624|47.83,31.18
Schwabach|213|49.33,11.02
Oviedo|322|28.67,-81.21
Paliā Kalān|102|28.43,80.58
Santo Ovídio|994|41.11,-8.60
Phrae|2249|18.15,100.14
Kerava|460|60.40,25.11
El Hajeb|279|33.69,-5.37
Millerovo|290|48.93,40.40
Râmnicu Sărat|1599|45.38,27.05
Cauquenes|1171|-35.97,-72.32
Carpentersville|113|42.12,-88.26
Bayāna|94|26.91,77.29
Szczecinek|720|53.71,16.70
Lake Oswego|467|45.42,-122.67
Santa Helena de Goiás|208|-17.81,-50.60
Tallbīsah|402|34.84,36.73
Rājula|45|21.04,71.44
Tank|62|32.22,70.38
Portimão|1848|37.14,-8.54
Sharm el-Sheikh|2250|27.92,34.33
Daik-u|1020|17.80,96.67
Ingeniero Pablo Nogués|514|-34.48,-58.71
Voghera|235|44.99,9.01
Muskogee|446|35.75,-95.37
Mirriah|841|13.71,9.15
Bodh Gaya|183|24.70,84.99
Miyoshidai|243|35.83,139.54
Burjassot|382|39.51,-0.41
Kandalaksha|804|67.15,32.41
Wonopringgo|179|-6.98,109.62
Keru|94|26.19,73.04
Vilafranca del Penedès|182|41.35,1.70
Dalnegorsk|502|44.56,135.62
Jiachuan|2|32.21,106.21
Hobbs|532|32.70,-103.14
Kalmar|2251|56.66,16.36
Choi Wan|675|22.33,114.21
Muskegon|475|43.23,-86.25
Shinshicho|1199|7.21,37.78
Hetoudian|27|37.02,120.57
Caltagirone|471|37.24,14.52
El Cerrito|123|3.69,-76.31
Xihu|1|29.10,106.40
Kollancode|64|8.29,77.11
Westerville|346|40.13,-82.93
Furmanov|704|57.25,41.11
Tunuyán|1521|-33.58,-69.02
Fribourg|2252|46.80,7.15
Glenrothes|489|56.20,-3.17
Kilakarai|64|9.23,78.79
Bougara|818|36.54,3.08
Ripollet|182|41.50,2.16
Anxiang|44|38.38,114.54
Little Elm|131|33.16,-96.94
Nijkerk|1238|52.22,5.49
Kumhāri|315|21.27,81.52
Saarlouis|1217|49.31,6.75
Hanover Park|113|42.00,-88.15
Itaitinga|122|-3.97,-38.53
Novo Horizonte|14|-21.47,-49.22
Orlândia|14|-20.72,-47.89
Chikodi|33|16.43,74.59
Oqtosh|510|39.92,65.93
Romny|982|50.74,33.50
Køge|2041|55.46,12.18
Hillsborough|914|40.51,-74.67
Pweto|134|-8.47,28.90
Khairtal|94|27.80,76.64
Iturama|110|-19.73,-50.20
Sinjār|184|36.32,41.88
Padang Rengas|410|4.77,100.85
Akbou|1244|36.46,4.53
Channelview|131|29.78,-95.11
Panama City|322|30.16,-85.66
El-Tor|2250|28.24,33.62
Pathanāmthitta|369|9.27,76.78
Tandlianwala|11|31.03,73.13
Ciampino|130|41.80,12.60
Murata|298|38.12,140.72
Zwedru|2253|6.07,-8.14
Sochaczew|178|52.23,20.24
Lens|1029|50.43,2.83
Maibara|796|35.32,136.28
Brzeg|1458|50.86,17.47
São Pedro|14|-22.55,-47.91
Sīdī Barānī|1242|31.61,25.93
Condado|1464|21.88,-79.84
San Vicente|868|-26.62,-54.13
Chōrōd|369|11.63,75.59
Ban Sang|1394|14.00,101.22
Barrancas|1201|10.96,-72.79
Florence|1379|34.20,-79.76
Bassano del Grappa|978|45.77,11.73
Nandigāma|177|16.77,80.29
Indi|33|17.18,75.95
Chak Azam Sahu|11|30.75,73.03
Waipahu|780|21.39,-158.01
Shawinigan|173|46.57,-72.75
Harbel|2053|6.25,-10.36
Kondli|18|28.61,77.33
Xinxing|27|36.05,119.54
Lyantor|877|61.62,72.16
Wake Forest|347|35.98,-78.51
Kampung Alor Mengkudu|552|6.09,100.39
Ma‘ale Adummim|1300|31.78,35.30
Buxtehude|580|53.47,9.69
Al Bīrah|1300|31.91,35.22
Rio Brilhante|351|-21.80,-54.55
Huber Heights|346|39.84,-84.12
Tinaco|1502|9.70,-68.43
Canvey Island|30|51.52,0.58
Ventanas|1116|-1.44,-79.46
Ahaus|317|52.08,7.01
Zhancheng|28|34.18,117.76
Savalou|2190|7.93,1.98
Bherāmāra|214|24.02,88.99
Surbiton|30|51.39,-0.30
Nueva Rosita|421|27.94,-101.22
Nildoh|13|21.11,78.99
Sento Sé|111|-9.75,-41.89
Kadiolo|783|10.55,-5.77
Miaozi|27|36.64,118.23
Kabnur|13|16.70,74.44
Haltern am See|317|51.74,7.18
Martinez|79|38.02,-122.13
Gagny|141|48.88,2.53
East Meadow|31|40.71,-73.56
Malavalli|33|12.39,77.06
Bradford|103|44.12,-79.57
Plettenberg Bay|61|-34.05,23.37
Tepotzotlán|189|19.71,-99.22
Thới Bình|1067|9.36,105.10
Weixinghu|1|29.24,105.88
Mühlhausen|1099|51.21,10.45
Hegeng|1|29.14,105.87
Fate|50|44.48,126.50
Canaã dos Carajás|215|-6.52,-49.85
Rengo|1118|-34.41,-70.86
Gisborne|2254|-38.65,178.00
Saronno|235|45.63,9.04
Khlong Yai|2245|11.78,102.89
Newala Kisimani|1392|-10.95,39.28
Entre Rios|111|-11.94,-38.08
Kamiiso|154|41.82,140.64
Limbang|707|4.75,115.01
Madīnat ‘Īsá|1539|26.17,50.55
Hanover|517|39.19,-76.72
Burhaniye|1033|39.50,26.97
Wheeling|113|42.14,-87.93
Apache Junction|188|33.42,-111.55
Sūlūru|177|13.70,80.02
Thanatpin|1020|17.29,96.58
Celje|2255|46.23,15.26
Whitley Bay|30|55.04,-1.45
Pleasant Grove|1107|40.36,-111.74
Songwŏn|1126|40.38,125.88
Songwŏn-ŭp|1126|40.37,126.31
General Güemes|573|-24.67,-65.05
Mabote|2256|-29.28,27.52
Kāman|94|27.66,77.27
Dej|903|47.15,23.87
Nova Olinda do Norte|135|-3.89,-59.10
Brookfield|534|43.06,-88.11
Masamba|220|-2.55,120.33
Dimitrovgrad|1910|42.05,25.60
Saint-Chamond|572|45.48,4.51
Chetwayi|369|10.53,76.05
Dār as Salām|956|26.28,32.06
Hitoyoshi|420|32.22,130.75
Nongthymmai|1374|25.56,91.91
Lasoano|608|6.26,45.39
Greenford|30|51.53,-0.36
Kennedy Town|335|22.28,114.13
Shahbazpur|183|26.31,87.29
Voorburg|364|52.07,4.36
Columbia Heights|440|38.93,-77.03
Abū Qīr|57|31.31,30.06
Dhī as Sufāl|403|13.83,44.11
Delaware|346|40.30,-83.07
Wādi|33|17.05,76.99
Phultala|214|22.72,89.51
Las Guacamayas|416|18.02,-102.21
Longshan|72|35.03,106.08
Ulianópolis|215|-3.74,-47.49
’Aïn Azel|998|35.82,5.51
Tirupati NMA|177|13.63,79.49
Kranj|2257|46.24,14.36
Roy|1107|41.16,-112.03
Valley Stream|31|40.66,-73.71
‘Izbat al Burj|492|31.51,31.84
San José de los Cerrillos|573|-24.90,-65.48
Rolim de Moura do Guaporé|546|-13.08,-62.28
Gauribidanur|33|13.61,77.52
Tāsgaon|13|17.04,74.60
La Chaux-de-Fonds|2258|47.10,6.83
Umm Hājar|2259|13.30,19.70
Spanish Fork|1107|40.11,-111.65
Weißenfels|1021|51.20,11.97
Agar|148|23.71,76.02
Stirling|489|56.12,-3.94
Volodymyr-Volynskyi|1106|50.85,24.32
Rajakilpakkam|64|12.92,80.17
Rusape|1075|-18.53,32.13
Andkhoy|1791|36.95,65.12
Steyr|1113|48.04,14.42
Keizer|467|44.99,-123.03
Dukuria|20|23.71,90.37
Pedro II|363|-4.42,-41.46
Guayacanes|1101|18.42,-69.46
Karatau|766|43.18,70.46
Woodlawn|517|39.32,-76.73
Lepaera|2260|14.78,-88.59
Gharonda Neemka Bangar|18|28.62,77.29
Yŏnsa-ŭp|830|41.91,129.01
Heist-op-den-Berg|563|51.08,4.73
Arnold|30|53.00,-1.13
Dibai|102|28.21,78.26
Lima|346|40.74,-84.11
Chiúre|1049|-13.38,39.78
Namlea|791|-3.26,127.09
Spartanburg|1379|34.95,-81.93
Santa Rosa de Osos|147|6.65,-75.46
Vavatenina|2160|-17.47,49.20
Sint-Truiden|563|50.82,5.19
Madaoua|1309|14.07,5.96
Robertsganj|102|24.69,83.07
Pen|13|18.74,73.10
Jasło|1169|49.75,21.47
Tarikere|33|13.71,75.81
Maudaha|102|25.68,80.11
Mateus Leme|110|-19.99,-44.43
Changshouhu|1|29.91,107.24
Santaluz|111|-11.26,-39.37
Bron|572|45.74,4.91
Caraballeda|1582|10.61,-66.85
Al Bayda|2261|13.99,45.57
Lubao|1096|-5.39,25.75
Sathyamangalam|64|11.51,77.24
Gharaunda|232|29.54,76.97
Beckum|317|51.76,8.04
Hermitage|441|36.20,-86.62
Pentecoste|122|-3.79,-39.27
Avezzano|1511|42.03,13.43
Baniachang|1036|24.52,91.36
Cheyyar|64|12.66,79.54
Saray|1176|40.53,49.72
Uchaly|293|54.36,59.44
Loralai|201|30.37,68.60
Ohangaron|1194|40.91,69.64
Otan Ayegbaju|476|7.95,4.79
Patía|847|2.07,-77.05
Sonepur|183|25.70,85.17
Tayshet|491|55.93,97.99
Niwai|94|26.36,75.92
Park Ridge|113|42.01,-87.84
Gogri Jamālpur|183|25.41,86.66
Hofheim am Taunus|469|50.09,8.45
Mango|1981|10.36,0.47
San Antonio de Padua|514|-34.66,-58.70
Haedo|514|-34.64,-58.59
Puerto Píritu|386|10.06,-65.04
Olkusz|385|50.28,19.57
Saint-Raphaël|1415|19.44,-72.20
Bilāsipāra|334|26.23,90.23
Monopoli|854|40.95,17.30
Mombaça|122|-5.74,-39.63
Ontinyent|382|38.82,-0.61
Uglich|499|57.52,38.32
Vakfıkebir|1022|41.05,39.28
Jinshan|72|34.81,105.43
Shahe|4|22.55,113.98
Stendal|1021|52.61,11.86
Qaşr-e Qand|542|26.25,60.75
Papakura|203|-37.06,174.94
Kampung Ayer Keroh|520|2.27,102.28
Juanjuí|2083|-7.18,-76.73
Baja|1570|46.18,18.95
Narón|887|43.50,-8.19
Leblon|43|-22.98,-43.22
Mizunami|708|35.37,137.25
Yolöten|1275|37.30,62.36
Falāvarjān|204|32.56,51.51
Satānā|13|20.59,74.20
Aghdam|2262|39.99,46.93
Bedēsa|638|8.90,40.78
Rāwatbhāta|94|24.93,75.59
Massapê|122|-3.52,-40.34
Tsubata|626|36.67,136.74
Bijeljina|1092|44.76,19.21
Winter Haven|322|28.02,-81.73
Martina Franca|854|40.70,17.34
Machado|110|-21.67,-45.92
Kanda|194|33.78,130.98
Quarto|349|40.88,14.14
Ksour Essaf|2062|35.42,10.99
Zhonghe|48|25.06,98.40
Agudos|14|-22.47,-48.99
Ellenabad|232|29.45,74.66
Bosconia|465|4.86,-73.98
Mae Chan|1770|20.15,99.85
Wānādongri|13|21.09,78.97
Parola|13|20.88,75.12
Staré Strašnice|282|50.08,14.51
Holešovice|282|50.10,14.45
Tietê|14|-23.10,-47.71
Coalville|30|52.72,-1.37
Jaíba|110|-15.34,-43.67
Nyahururu|1829|0.04,36.36
Aventura|322|25.96,-80.14
Pāthri|13|19.26,76.43
Kawanoechō|583|34.02,133.58
Bopal|45|23.03,72.47
Severna Park|517|39.07,-76.55
Royal Palm Beach|322|26.71,-80.23
St Albans|53|-37.74,144.80
Jeremoabo|111|-10.08,-38.35
Kulebaki|257|55.41,42.53
Chettipālaiyam|64|11.17,77.34
Matozinhos|110|-19.56,-44.08
Leyland|30|53.70,-2.69
Tumeremo|328|7.30,-61.50
Pontal|14|-21.02,-48.04
Damaia|579|38.75,-9.21
Chadderton|30|53.54,-2.14
Kwidzyn|605|53.72,18.93
Gīnch’ī|638|9.03,38.15
Batī|627|11.19,40.02
Yasynuvata|354|48.13,37.86
Troitsk|19|55.48,37.31
Bäherden|1875|38.44,57.43
Beverwijk|418|52.48,4.66
Brighton|425|39.99,-104.82
Rushden|30|52.29,-0.60
Taymā’|452|27.62,38.54
Esplanada|111|-11.80,-37.95
Vilagarcía de Arousa|887|42.60,-8.76
Banikoara|1909|11.30,2.44
Ituverava|14|-20.34,-47.78
Phenix City|1110|32.47,-85.00
Karoi|1529|-16.81,29.69
Faratsiho|973|-19.40,46.95
Puerto Varas|1012|-41.32,-72.99
Milton|584|34.13,-84.30
Kalbā|171|25.05,56.35
La Grita|894|8.13,-71.98
Kidatu|623|-7.70,36.96
Neufchâtel-Est–Lebourgneuf|173|46.85,-71.34
Boma la Ngombe|1086|-3.33,37.15
Jarinu|14|-23.10,-46.73
Mandeni|87|-29.15,31.41
Kahrīzak|41|35.35,51.84
Sungurlu|950|40.17,34.37
Jekulo|179|-6.81,110.93
Baksan|1028|43.68,43.54
Talattala|369|8.87,76.67
Perote|670|19.56,-97.24
Tāybād|132|34.74,60.78
Braine-l'Alleud|1160|50.68,4.37
Havelian|62|34.05,73.16
Muang Phônsavan|2263|19.45,103.19
Jincheng|2264|24.43,118.32
Jhālrapātan|94|24.54,76.17
Hemer|317|51.39,7.77
Tonekābon|985|36.82,50.87
Taman Tun Dr Ismail|223|3.15,101.63
Sun City|188|33.60,-112.27
Guariba|14|-21.36,-48.23
Zira|191|30.97,74.99
Lake Worth Beach|322|26.62,-80.07
Payandé|562|4.30,-75.10
Pokrov|329|47.65,34.11
Turiaçu|343|-1.66,-45.37
Be’er Ya‘aqov|947|31.94,34.84
Grabouw|61|-34.15,19.02
Vaulx-en-Velin|572|45.79,4.93
Považská Bystrica|1977|49.12,18.42
Leh|2265|34.17,77.58
Falkensee|1212|52.56,13.09
Joué-lès-Tours|1383|47.35,0.67
Ogoja|555|6.66,8.80
Paracho de Verduzco|416|19.65,-102.05
Monrovia|79|34.15,-118.00
Dorcheh Pīāz|204|32.62,51.56
Hollister|79|36.85,-121.40
Los Banos|79|37.06,-120.85
Calaca|345|13.93,120.81
Kānker|315|20.27,81.49
Uto|420|32.68,130.67
Cansanção|111|-10.67,-39.50
Porteirinha|110|-15.74,-43.03
Sārangpur|148|23.57,76.47
Sewell|914|39.77,-75.14
Arrah|1433|6.67,-3.97
Sandūr|33|15.09,76.55
Bāngarmau|102|26.89,80.21
Karangnongko|179|-7.80,110.59
Kanigiri U|177|15.41,79.51
Rezh|216|57.37,61.40
Posse|208|-14.09,-46.37
Yingpan|48|26.45,99.15
Plant City|322|28.02,-82.11
Anié|1758|7.75,1.20
Ipanema|43|-22.98,-43.20
Bayt Ḩānūn|700|31.54,34.54
Novovoronezh|306|51.32,39.22
Yihe|1|29.74,107.22
Struga|2266|41.18,20.68
Yeadon|30|53.86,-1.69
Jaito|191|30.45,74.89
Matamey|841|13.42,8.47
Bambey|292|14.70,-16.46
Aliança|187|-7.60,-35.23
Dongargarh|315|21.19,80.75
Phulbāni|267|20.48,84.23
Tozeur|2267|33.92,8.13
Progreso|273|21.28,-89.66
Lukwatini|747|-26.06,30.82
Domaa-Ahenkro|1644|7.27,-2.87
Lissone|235|45.61,9.24
Katsuragi|755|34.49,135.70
Lloret de Mar|182|41.70,2.85
Malayinkeezhu|369|8.49,77.04
Greenfield|534|42.96,-88.01
Ḩarastā|1558|33.56,36.37
Attingal|369|8.70,76.82
Libenge|1172|3.65,18.64
Perunkalattu|64|12.92,80.08
Blyth|30|55.13,-1.51
Tynda|1071|55.15,124.74
Morsi|13|21.34,78.01
Marion|1115|42.03,-91.60
Del Pilar|607|15.04,120.70
Protvino|1027|54.87,37.22
Pandan|620|11.74,122.10
Nossa Senhora da Glória|455|-10.22,-37.42
Ataq|2268|14.54,46.83
Santa Cruz|358|-6.23,-36.02
Gecheng|1|31.95,108.66
Dar el Beïda|126|36.71,3.21
Mei Foo Sun Chuen|666|22.34,114.14
Braintree|466|42.20,-71.00
Tanjung|463|-2.17,115.41
Falun|2200|60.60,15.63
Newnan|584|33.38,-84.80
Alfortville|141|48.81,2.42
São Manuel|14|-22.73,-48.57
Pilibangan|94|29.45,74.10
La Courneuve|141|48.93,2.40
Hanyuan|72|34.01,105.29
Texarkana|131|33.43,-94.05
Eccles|30|53.48,-2.33
Banjul|803|13.45,-16.58
Santos Lugares|514|-34.60,-58.54
Warwick|30|52.28,-1.58
Sumusţā as Sulţānī|936|28.92,30.85
Wigston Magna|30|52.58,-1.09
Dubno|1024|50.41,25.76
Sestroretsk|55|60.10,29.96
Tsz Wan Shan|675|22.35,114.20
Aïn el Bya|390|35.80,-0.30
Sderot|1057|31.52,34.60
Jelilyüzi|75|43.97,81.54
Villaflores|503|16.23,-93.27
Nelamangala|33|13.10,77.39
Assin Foso|1119|5.70,-1.65
Sindgi|33|16.92,76.23
Namialo|404|-14.92,39.98
Monterotondo|130|42.05,12.62
Mananara|2160|-16.17,49.77
Vettūr|369|8.72,76.73
Guanarito|1198|8.70,-69.21
Péhonko|2028|10.23,2.00
Bhadgaon|13|20.67,75.23
Châtellerault|963|46.82,0.55
Addison|113|41.93,-87.99
Jungpyong|368|36.78,127.58
Salvatierra|197|20.22,-100.88
Rukungiri|1090|-0.84,29.94
Presidente Figueiredo|135|-2.03,-60.02
Xiluo|35|23.80,120.46
Köneürgenç|1156|42.33,59.15
Bom Jesus do Itabapoana|43|-21.13,-41.68
Jacaltenango|1764|15.67,-91.71
Fengolo|1025|6.79,-7.39
Boseong|928|34.77,127.08
San Pablo|344|10.05,-75.27
Reynoldsburg|346|39.95,-82.81
Zeghanghane|556|35.16,-3.00
Ratia|232|29.69,75.58
Nosy Varika|2269|-20.58,48.53
Kepez|1372|40.09,26.39
Tomobe|946|36.35,140.30
Odenton|517|39.08,-76.70
São Caitano|187|-8.33,-36.14
Sam Phran|1522|13.73,100.22
Mableton|584|33.82,-84.58
Villepinte|141|48.96,2.53
Andújar|444|38.04,-4.05
Sirūr|13|18.83,74.37
Kanekomachi|749|36.41,139.00
Ashta|13|16.95,74.41
Adjumani|1237|3.38,31.79
Hilton Head|1379|32.22,-80.75
Lālganj|183|25.87,85.17
Tinnanūr|64|13.11,80.03
Bantay|1261|17.58,120.39
Grants Pass|467|42.44,-123.33
Oeiras|363|-7.03,-42.13
Bandipura|229|34.42,74.64
Kalutara|473|6.58,79.96
Wayao|28|34.38,118.23
Qorof|608|6.58,46.43
Tange|72|34.63,104.84
Würselen|317|50.82,6.13
Redcar|30|54.62,-1.06
Indian Trail|347|35.08,-80.67
Vasylkiv|1130|50.18,30.31
Bahía de Caráquez|836|-0.60,-80.42
Tokār|603|18.43,37.73
Pedreiras|343|-4.57,-44.59
Pujali|65|22.47,88.15
Heston|30|51.48,-0.38
Garhmuktesar|102|28.79,78.10
Brasschaat|563|51.29,4.49
Sinsheim|497|49.25,8.88
Santa Rita|343|-3.14,-44.33
Kampene|1044|-3.60,26.67
Kabare|384|-2.50,28.79
Calumet City|113|41.62,-87.53
Kassambya|1369|-1.20,31.45
Mińsk Mazowiecki|178|52.18,21.57
Giyani|940|-23.30,30.72
Saint-Benoît|1324|-21.04,55.72
Lagkadás|850|40.75,23.07
Lincoln Park|475|42.25,-83.18
Don Benito|1345|38.96,-5.86
Yuanyang|1|29.67,106.56
Guojia|72|34.97,105.56
Douentza|1208|15.01,-2.95
Grimbergen|563|50.93,4.37
Bentota|1660|6.43,80.00
Sukhothai|2230|17.01,99.82
Tursunzoda|2149|38.51,68.23
Lynnwood|399|47.82,-122.32
Bahādurganj|183|26.26,87.82
Beşikdüzü|1022|41.05,39.23
Cesano Maderno|235|45.63,9.15
Jesi|1688|43.52,13.24
Benfica|579|38.75,-9.20
Villeta|1060|-25.51,-57.57
Dom Pedrito|217|-30.98,-54.67
Belalcázar|847|2.65,-75.97
Nakodar|191|31.13,75.48
Farnham|30|51.21,-0.80
Paungde|1020|18.49,95.51
Cibitoke|2270|-2.89,29.12
Oleśnica|449|51.21,17.39
Vilvoorde|563|50.93,4.43
Lūnāvāda|45|23.13,73.61
Hồng Lĩnh|958|18.53,105.71
Laval-des-Rapides|173|45.56,-73.70
Melito di Napoli|349|40.92,14.23
Campos Novos|456|-27.40,-51.23
Goes|2144|51.50,3.89
Castelo|574|-20.60,-41.18
Sassuolo|721|44.54,10.78
Hanawa|863|40.18,140.79
Serik|240|36.92,31.10
Tamra|1783|32.85,35.20
Chester-le-Street|30|54.86,-1.57
Vazhayur|369|11.22,75.90
Grand-Lahou|1405|5.14,-5.02
Biyang|25|29.93,117.95
Buston|934|40.23,69.69
Beloit|534|42.51,-89.03
Talas|224|38.69,35.55
Pimenta Bueno|546|-11.67,-61.19
Belleville|914|40.79,-74.15
Golbahār|132|36.57,59.19
Hojāi|334|26.00,92.86
Akbarpur|102|26.43,82.53
Dunhao|1|31.33,108.36
Luoqi|1|29.72,106.93
Muizenberg|61|-34.10,18.48
Longview|399|46.14,-122.94
Santa Teresa|189|19.84,-99.23
Sarzedo|110|-20.04,-44.14
Pylaía|850|40.60,22.99
Skövde|500|58.39,13.85
Santiago|288|25.43,-100.15
Vršovice|282|50.07,14.46
Debila|1207|33.52,6.95
Ronda|444|36.74,-5.17
Los Palacios y Villafranca|444|37.16,-5.92
Qina|48|26.31,100.63
Missão Velha|122|-7.25,-39.14
Wermelskirchen|317|51.14,7.22
Pīpār|94|26.38,73.54
Lanka|334|25.93,92.95
Bek’ojī|638|7.53,39.25
Columbia|441|35.62,-87.04
Ipueiras|122|-4.54,-40.72
Kamizawa|396|35.10,138.95
Elixku|75|38.71,77.37
Nové Zámky|1708|47.99,18.16
San Jerónimo Cuatro Vientos|189|19.29,-98.84
Chetouane|1249|34.92,-1.30
Tuensang|1413|26.27,94.82
Great Malvern|30|52.11,-2.33
South Miami Heights|322|25.60,-80.38
Dargaz|132|37.44,59.11
Vuyyūru|177|16.36,80.84
Lakshmeshwar|33|15.13,75.47
Stouffville|103|43.97,-79.25
Chieri|372|45.01,7.82
Houghton-Le-Spring|30|54.84,-1.46
Portage|360|41.58,-87.18
Westfield|360|40.04,-86.13
New Albany|360|38.29,-85.82
Marratxí|658|39.62,2.73
Farafangana|2215|-22.82,47.83
Katsina-Ala|730|7.17,9.28
Kumta|33|14.43,74.42
Liufeng|72|34.73,105.39
Araçuaí|110|-16.85,-42.07
Eqbālīyeh|41|35.30,51.54
Malbork|605|54.04,19.03
Yāval|13|21.17,75.70
Clifton Park|31|42.87,-73.77
Mudong|1|29.57,106.84
Babīlē|638|9.23,42.33
Grugliasco|372|45.07,7.58
Buyale|1090|1.93,32.12
Bake|1|29.90,107.02
Tilda Newra|315|21.55,81.80
Zhiping|1|29.26,106.36
Fort Lee|914|40.85,-73.97
Sunan|90|39.20,125.69
Sant Adrià de Besòs|182|41.43,2.22
Stratford|30|51.53,0.00
Alto Hama|509|-12.23,15.55
Andapa|1695|-14.65,49.65
Kalinkovichi|591|52.13,29.33
Itambé|187|-7.41,-35.11
Simpang|483|-1.26,104.10
Serdobsk|568|52.46,44.22
Bogorodsk|257|56.10,43.51
Brejo|343|-3.68,-42.75
Botataung|68|16.77,96.17
Feldkirch|2052|47.24,9.60
Barra|349|40.84,14.32
Arris|896|35.26,6.35
José Bonifácio|14|-21.05,-49.69
Coesfeld|317|51.94,7.17
Kaarina|1132|60.41,22.37
Esch-sur-Alzette|2271|49.50,5.98
Kantharalak|2167|14.64,104.65
Kattivākkam|64|13.22,80.32
Brighton|31|43.15,-77.55
Peringottupulam|369|11.03,76.10
Jawi|1065|5.22,100.49
Bartlesville|446|36.75,-95.98
Yylanly|1156|41.83,59.65
Bitterfeld-Wolfen|1021|51.62,12.32
Wołomin|178|52.34,21.24
Juan José Castelli|891|-25.95,-60.62
Médina Gounas|1597|13.14,-13.76
Schaffhausen|2272|47.70,8.63
Fraiburgo|456|-27.03,-50.92
La Ceja|147|6.03,-75.43
Kouango|1736|4.99,19.96
Dadamtu|75|43.98,81.31
Shetou|35|23.90,120.59
Xianlong|1|29.15,105.78
Ewing|914|40.27,-74.80
San Juan|131|26.19,-98.16
Salyan|2273|39.60,48.98
Sohna|232|28.25,77.07
Temryuk|357|45.27,37.40
Washinomiya|243|36.10,139.66
Schwäbisch Hall|497|49.11,9.74
Licata|471|37.10,13.94
Upplands Väsby|210|59.52,17.91
Odorheiu Secuiesc|2274|46.30,25.30
Hang Hau|696|22.32,114.27
Patāmundai|267|20.58,86.56
Amargosa|111|-13.03,-39.60
Chuhuyiv|231|49.84,36.69
Mendez-Nuñez|345|14.13,120.91
Ar Rahad|726|12.72,30.65
Haomen|120|37.38,101.62
Pehuajó|514|-35.81,-61.90
Herstal|1160|50.66,5.62
Kodaikānāl|64|10.24,77.49
Mission Bend|131|29.69,-95.66
Bichena|627|10.45,38.20
Āwash|2086|8.99,40.17
Dashtobod|1230|40.13,68.49
Zhetysay|1063|40.78,68.33
Ichchāpuram|177|19.11,84.69
Cambrai|1029|50.18,3.23
Netishyn|931|50.33,26.65
Kanie|129|35.13,136.80
West Bridgford|30|52.93,-1.13
Bibiani|2275|6.45,-2.32
Nokia|974|61.47,23.50
Kozáni|2276|40.30,21.79
Niederkassel|317|50.82,7.04
Newton Abbot|30|50.53,-3.61
Florida|2277|-34.10,-56.21
Sarankhola|214|22.31,89.79
Uzunköprü|1227|41.27,26.69
Daryāpur|13|20.92,77.33
Matale|1559|7.47,80.62
Iperó|14|-23.35,-47.69
Chunār|102|25.13,82.88
Kajaani|2278|64.23,27.73
San Juan Capistrano|79|33.50,-117.66
Amīnpur|42|17.52,78.32
Mungeli|315|22.07,81.69
Igangan|83|7.68,3.18
Temblador|474|9.01,-62.64
Qīāmdasht|41|35.52,51.65
Cái Đôi Vàm|1067|8.86,104.81
Osmancık|950|40.98,34.80
Pahrump|477|36.21,-115.98
Barnagar|148|23.05,75.38
Cascais|579|38.70,-9.42
Masohi|791|-3.30,128.97
Pūrna|13|19.18,77.03
Poissy|141|48.93,2.05
Mangotsfield|30|51.49,-2.50
Maia|994|41.24,-8.62
Bocaranga|2279|6.99,15.64
Estahbān|260|29.13,54.04
Los Realejos|739|28.38,-16.58
Letlhakane|2008|-21.41,25.59
Sutton in Ashfield|30|53.13,-1.26
Novokubansk|357|45.11,41.04
Lakki|62|32.61,70.91
Curuzú Cuatiá|793|-29.79,-58.05
Airdrie|489|55.87,-3.98
Khunti|238|23.08,85.28
Modugno|854|41.08,16.78
Luhuan|2280|22.12,113.55
Bongouanou|1433|6.65,-4.20
Saint Charles|517|38.60,-76.94
Sheybān|378|31.41,48.79
Tamamura|749|36.30,139.12
Temple City|79|34.11,-118.06
Česká Lípa|1602|50.69,14.54
Porta Westfalica|317|52.23,8.92
Betafo|973|-19.83,46.85
Marion|346|40.59,-83.13
Conflans-Sainte-Honorine|141|49.00,2.10
Itu|660|5.20,7.98
La Troncal|2281|-2.42,-79.34
M’Daourouch|1334|36.08,7.82
Mechanicsville|644|37.61,-77.37
Prijedor|1092|44.98,16.71
Jesús María|143|-30.98,-64.09
Datteln|317|51.66,7.35
Billericay|30|51.63,0.42
Lufkin|131|31.34,-94.73
Pennsauken|914|39.96,-75.06
Sukhoy Log|216|56.91,62.03
’Aïn el Turk|390|35.74,-0.77
Sakaiminato|1197|35.54,133.23
Rome|584|34.26,-85.16
Borehamwood|30|51.65,-0.28
Ô Chợ Dừa|34|21.02,105.82
Ramon|1274|16.78,121.54
Betong|707|1.40,111.52
Yabēlo|638|4.88,38.08
Mersa|627|11.67,39.65
Ādīs Zemen|627|12.12,37.78
Vršac|1108|45.12,21.30
Mattapan|466|42.27,-71.09
Longxing|1|29.70,106.79
Kouroussa|1089|10.65,-9.88
Hövsan|128|40.37,50.09
Nargund|33|15.72,75.39
Marsabit|2123|2.33,37.99
Arys|1063|42.43,68.81
Claremont|79|34.10,-117.72
Piaseczno|178|52.08,21.02
Włochy|178|52.18,20.95
Yaita|577|36.80,139.93
Parappur|369|11.01,75.99
Srono|95|-8.40,114.27
Jalilabad|2282|39.21,48.49
Arucas|739|28.12,-15.52
Maasmechelen|563|50.97,5.69
Photharam|1509|13.69,99.85
Kamunting|410|4.88,100.73
Teruel|443|40.35,-1.11
Neem ka Thana|94|27.74,75.79
Bathurst|51|-33.42,149.58
Qahā|263|30.28,31.21
Solano|1274|16.52,121.18
Franklin|534|42.89,-88.04
Dachang|1|31.27,109.80
Richfield|697|44.88,-93.28
Vilappil|369|8.52,77.04
Mim|2283|6.90,-2.56
Quán Hàu|1281|17.40,106.64
Slantsy|1689|59.12,28.09
Mont-de-Marsan|963|43.89,-0.50
Bell|79|33.98,-118.19
Exmouth|30|50.62,-3.40
Izkī|1759|22.93,57.77
Lewiston|1883|44.10,-70.21
Sugai|222|34.75,135.80
Zutphen|1238|52.14,6.20
Varaždin|2284|46.30,16.34
Aparecida|14|-22.85,-45.23
Kestel|91|40.20,29.21
Nilanga|13|18.12,76.75
Dunedin|322|28.02,-82.77
Naharlagun|1961|27.10,93.70
Usuki|614|33.12,131.80
Ameca|219|20.55,-104.05
Butel|618|42.03,21.45
Kendall West|322|25.71,-80.44
Del Rio|131|29.36,-100.90
Libeň|282|50.11,14.47
Boisar|13|19.80,72.76
Hangu|62|33.53,71.06
Komatsushimachō|955|34.00,134.58
Ben Ahmed|82|33.07,-7.24
Viana do Castelo|2169|41.69,-8.83
’Aïn Deheb|1231|34.84,1.55
Bodocó|187|-7.78,-39.94
Campo Novo do Parecis|495|-13.68,-57.89
Al Qunayţirah|2285|33.13,35.82
Oakville|616|38.47,-90.30
Mrauk U|1228|20.59,93.19
Kukës|2286|42.08,20.42
Commack|31|40.84,-73.29
An Nuşayrāt|700|31.45,34.39
Plaisir|141|48.82,1.95
Rūdān|777|27.44,57.19
Menomonee Falls|534|43.18,-88.12
Ausa|13|18.25,76.50
Tonbridge|30|51.20,0.27
Gharyan|2287|32.17,13.02
Tchibanga|2288|-2.93,10.98
Petrolândia|187|-8.98,-38.22
Moorpark|79|34.29,-118.88
Girau do Ponciano|311|-9.88,-36.83
Sheraro|637|14.40,37.93
Dubti|2086|11.73,41.08
Apodi|358|-5.66,-37.80
Sadābād|102|27.44,78.04
Tomelloso|1252|39.16,-3.02
Sokolohirsk|716|48.63,38.52
Gadsden|1110|34.01,-86.01
Issaquah|399|47.53,-122.03
Heunghae|598|36.11,129.35
Agua Dulce|670|18.14,-94.15
Llucmajor|658|39.49,2.89
Risalpur Cantonment|62|34.06,71.99
Weituo|1|30.04,106.15
Maspalomas|739|27.76,-15.59
Piumhi|110|-20.47,-45.96
Bindki|102|26.04,80.58
Gigante|768|2.39,-75.55
Mahālingpur|33|16.39,75.11
Rāvu|148|22.64,75.81
Ban Ang Sila|1098|13.34,100.93
Spring Hill|441|35.75,-86.93
Setouchi|427|34.66,134.14
Setor Complementar de Indústria e Abastecimento|137|-15.78,-47.99
Mālpura|94|26.28,75.36
Wai|13|17.95,73.89
Bramhapuri|13|20.61,79.86
Trumbull|1357|41.24,-73.20
Shikaripura|33|14.27,75.36
Teykovo|704|56.86,40.54
Rifu|298|38.33,140.98
Olive Branch|1332|34.96,-89.83
Mooresville|347|35.58,-80.81
Guayaramerín|1625|-10.83,-65.36
Bel Air|93|14.56,121.03
Shirdi|13|19.77,74.48
Cañada de Gómez|337|-32.82,-61.40
Yamarugley|608|6.81,46.08
Dhabad|1507|6.43,46.46
Bugiri|1563|0.57,33.74
West Torrington|1357|41.82,-73.14
Hato Mayor del Rey|2289|18.77,-69.26
Rāmsar|985|36.92,50.65
Neduva|369|11.06,75.87
Blagodarnyy|664|45.10,43.44
Nishishinminato|693|36.78,137.08
Kep|2290|10.48,104.32
Humbe|1497|-16.69,14.90
Kakhovka|1894|46.82,33.48
Willowbrook|79|33.92,-118.26
Marseille 07|362|43.28,5.36
Leavenworth|719|39.31,-94.92
Akoupé|1405|6.38,-3.89
Clinton|517|38.77,-76.90
Realejo Alto|739|28.38,-16.59
Venganoor|369|8.40,77.00
Paphos|2291|34.78,32.42
Bad Vilbel|469|50.18,8.74
Cegléd|1836|47.17,19.80
Colinas do Tocantins|864|-8.06,-48.48
Kidodi|623|-7.60,37.00
Wete|2292|-5.06,39.73
Nuoro|1352|40.32,9.33
Chernushka|326|56.51,56.08
Ramanattukara|369|11.18,75.87
Tyldesley|30|53.51,-2.47
Waingapu|619|-9.66,120.26
La Rinconada|444|37.49,-5.98
Cottage Grove|697|44.83,-92.94
Mokokchūng|1413|26.32,94.52
Pinjaur|232|30.80,76.92
Vassouras|43|-22.40,-43.66
Jipijapa|836|-1.35,-80.58
Port-Vila|2293|-17.74,168.31
Wildwood|616|38.58,-90.66
Waregem|563|50.89,3.43
Hyde|30|53.45,-2.08
Labranza|1034|-38.77,-72.75
Yalutorovsk|406|56.65,66.30
Mādāyi|464|12.03,75.24
Valuyki|794|50.20,38.12
Esperanza|337|-31.45,-60.93
Mulia|1377|-3.71,137.99
Richmond West|322|25.61,-80.43
Partūr|13|19.60,76.22
Novokazalinsk|774|45.85,62.15
San José de Mayo|2294|-34.34,-56.71
Görükle|91|40.23,28.84
Dương Minh Châu|1109|11.38,106.23
Sanmiao|1|30.24,106.13
Michalovce|1073|48.75,21.92
Santa Teresa|43|-22.92,-43.19
Marignane|362|43.42,5.21
Develi|224|38.39,35.49
Calcutta|747|-24.98,31.23
Miyama|194|33.12,130.50
Tanda|1014|7.80,-3.17
Richmond|360|39.83,-84.89
Sanare|262|9.75,-69.65
Pampanito|1019|9.41,-70.50
Petagas|593|5.91,116.05
Mount Pleasant|440|38.93,-77.04
Fūman|513|37.22,49.31
Bang Khlo|58|13.70,100.51
Kraśnik|809|50.92,22.23
Minamibōsō|327|35.03,139.93
Oregon City|467|45.36,-122.61
ʻEwa Gentry-West Loch|780|21.35,-158.03
Avdiyivka|354|48.14,37.75
Goldsboro|347|35.38,-77.99
El Vendrell|182|41.22,1.53
Talakkād|369|10.88,75.93
Manhattan Beach|79|33.88,-118.41
Mannar|1268|8.99,79.88
Krishnarājāsāgara|33|12.44,76.38
Marialva|156|-23.48,-51.79
Parkland|399|47.16,-122.43
Chippenham|30|51.46,-2.12
Sai Kung|696|22.38,114.27
Igarapé-Açu|215|-1.13,-47.62
Tit Mellil|82|33.56,-7.49
Martinez|584|33.52,-82.08
Tagudin|1261|16.94,120.44
Tambolaka|619|-9.43,119.24
Itaqui|217|-29.13,-56.55
San Jose|1203|13.35,123.55
Zhutang|48|22.72,99.81
Phichit|2295|16.44,100.35
Abashiri|154|44.02,144.27
Crailsheim|497|49.13,10.07
Jhābua|148|22.77,74.59
Madipakkam|64|12.96,80.20
East Florence|1110|34.81,-87.65
Kyle|131|29.99,-97.88
Kearns|1107|40.66,-112.00
Leamington|103|42.05,-82.60
Karāla|18|28.74,77.04
Linton Hall|644|38.76,-77.57
Saddat al Hindīyah|640|32.72,44.28
Lobos|514|-35.19,-59.10
Kumo|535|10.05,11.21
Billingham|30|54.59,-1.29
Dieppe|1210|49.92,1.08
Xalisco|813|21.44,-104.90
Longhe|1|29.84,107.99
Eirunepé|135|-6.66,-69.87
Owando|2296|-0.48,15.90
Gariadhar|45|21.54,71.58
Kakrāla|102|27.89,79.19
Pontypool|752|51.70,-3.04
Iporá|208|-16.44,-51.12
Bīdāsar|94|27.84,74.32
Tupelo|1332|34.26,-88.70
Coyotepec|189|19.78,-99.21
Lahār|148|26.19,78.94
Sōsa|327|35.72,140.55
Tibati|1031|6.47,12.63
Af’abet|2297|16.19,38.69
Det Udom|1490|14.91,105.08
Puerto del Rosario|739|28.50,-13.86
Shimen|1|29.10,106.03
Wesseling|317|50.83,6.97
Kaputa|1229|-8.47,29.66
Voerde|317|51.60,6.69
Tangi|62|34.30,71.65
Puntarenas|2298|9.98,-84.84
Rio Claro|2299|10.31,-61.18
Ambasamudram|64|8.71,77.45
Ramu|1543|3.93,41.22
Karlova Ves|677|48.15,17.06
Adamantina|14|-21.69,-51.07
Islāmpur|183|25.14,85.21
Hwangju-ŭp|859|38.67,125.78
Ciudad Mendoza|670|18.81,-97.18
Shisō|209|34.98,134.56
Nesttun|885|60.32,5.35
Montélimar|572|44.55,4.75
Hot Springs|1148|34.50,-93.06
Kualakapuas|845|-3.01,114.39
Wildomar|79|33.60,-117.28
General Alvear|1521|-34.98,-67.70
Kaipamangalam|369|10.33,76.14
Sinkat|603|18.84,36.84
Walkden|30|53.52,-2.40
Torre-Pacheco|621|37.74,-0.95
Prestea|732|5.43,-2.14
Medchal|42|17.63,78.48
Kyŏngsŏng|830|41.59,129.61
Beslan|865|43.19,44.53
Ganaur|232|29.13,77.02
Wentzville|616|38.81,-90.85
Sholinganallur|64|12.89,80.23
Korem|637|12.51,39.52
Kovūr|177|14.50,79.99
Tuljāpur|13|18.01,76.07
Riacho de Santana|111|-13.61,-42.94
Kaminoyama|1006|38.15,140.27
Ilhabela|14|-23.78,-45.36
Tremblay-en-France|141|48.95,2.57
Choisy-le-Roi|141|48.77,2.42
Jagodina|253|43.98,21.26
Cieszyn|901|49.75,18.63
Ban Phai|1546|16.06,102.73
Emsdetten|317|52.17,7.53
Roseville|697|45.01,-93.16
Barpeta Road|334|26.50,90.97
Uravakonda|177|14.94,77.25
Caijiagang|1|29.74,106.48
Oleiros|887|43.33,-8.32
Valrico|322|27.94,-82.24
Isumi|327|35.23,140.40
Porto União|456|-26.24,-51.08
Babīna|102|25.24,78.47
Rafiganj|183|24.82,84.63
‘Afak|843|32.06,45.25
Wangon|179|-7.52,109.05
Misungwi|296|-2.85,33.08
Saint-Martin-d'Hères|572|45.18,5.76
Coventry|1195|41.70,-71.68
Kangle|1|31.11,109.43
Dúbravka|677|48.19,17.04
Skellefteå|1440|64.75,20.95
Camajuaní|1002|22.48,-79.75
Kalalé|983|10.29,3.38
Sidi ech Chahmi|390|35.66,-0.52
Rosenberg|131|29.56,-95.81
Stutterheim|305|-32.57,27.42
Şaḩneh|493|34.48,47.69
Abucay|607|14.73,120.53
Aroa|1133|10.44,-68.89
Bettendorf|1115|41.52,-90.52
Harper|2300|4.38,-7.71
Ghinnir|638|7.14,40.71
Gīdolē|1142|5.65,37.37
Ziyang Chengguanzhen|12|32.52,108.53
Esim|732|4.87,-2.24
Mâcon|1305|46.31,4.83
Umarga|13|17.84,76.62
Jarosław|1169|50.02,22.68
Kami|194|33.53,130.76
Hınıs|407|39.36,41.69
East Point|584|33.68,-84.44
Marvila|579|38.74,-9.10
Igatpuri|13|19.70,73.56
Perumanna|369|11.25,75.89
Abay|595|49.64,72.87
Ōfunato|892|39.07,141.72
Santa Ana|894|7.64,-72.28
El Kala|1890|36.90,8.44
Budhāna|102|29.29,77.48
Garibaldi|217|-29.26,-51.53
Wageningen|1238|51.97,5.67
Ambato Boeny|975|-16.47,46.72
Feijó|687|-8.17,-70.35
Pleebo City|2300|4.59,-7.67
Prattville|1110|32.46,-86.46
Domingos Martins|574|-20.36,-40.66
Bermejo|1310|-22.73,-64.34
Lingsugūr|33|16.16,76.52
Chirundu|1235|-16.04,28.84
Nkoranza|1729|7.57,-1.71
Ponte Vedra Beach|322|30.24,-81.39
Zorgo|2301|12.25,-0.62
Dwarsloop|940|-24.79,31.10
Tala|219|20.65,-103.70
Kohtla-Järve|2025|59.40,27.27
Rājpīpla|45|21.87,73.50
San Martín Azcatepec|189|19.69,-98.97
Baradero|514|-33.81,-59.50
Uwa|583|33.36,132.51
Camamu|111|-13.95,-39.10
Boardman|346|41.02,-80.66
Dharangaon|13|21.01,75.27
Chur|2302|46.85,9.53
Tai Koo|2303|22.28,114.22
Ad Dilam|74|23.99,47.16
Pilar|311|-9.60,-35.96
Mahemdāvād|45|22.82,72.76
Shidui|27|36.39,119.31
Yongjing|35|23.92,120.55
Cooper City|322|26.06,-80.27
Dinar|999|38.06,30.17
Mapo|28|34.52,117.07
Pilão Arcado|111|-10.00,-42.48
Hillerød|285|55.93,12.30
Kasimov|557|54.94,41.40
Oxon Hill-Glassmanor|517|38.80,-76.97
Quimbaya|870|4.62,-75.76
Langao Chengguanzhen|12|32.30,108.89
Bragança|2304|41.81,-6.76
Tlapacoyan|670|19.96,-97.21
Tonalá|503|16.09,-93.75
Funaishikawa|946|36.47,140.57
Paris 08 Élysée|141|48.88,2.32
Falkirk|489|56.00,-3.79
Conceição do Jacuípe|111|-12.32,-38.77
Tahuna|634|3.61,125.49
Villamaría|662|5.05,-75.51
Badessa|1142|6.88,37.94
Yerköy|1700|39.64,34.47
Neu-Isenburg|469|50.05,8.69
Goya|1025|6.56,-7.43
Tha Bo|1922|17.85,102.58
Sumberpucung|95|-8.16,112.48
Karamsad|45|22.54,72.90
Egypt Lake-Leto|322|28.02,-82.51
Znojmo|706|48.86,16.05
Loei|2305|17.49,101.73
Sūrandai|64|8.98,77.42
Sinendé|983|10.35,2.38
Amparafaravola|1952|-17.59,48.22
Aosta|2306|45.74,7.32
Hendek|902|40.80,30.75
Manali|64|13.17,80.27
Yakami|955|34.14,134.50
La Possession|1324|-20.93,55.33
Wāris Alīganj|183|25.02,85.64
Oak Creek|534|42.89,-87.86
Safranbolu|1478|41.25,32.69
Santiago de las Vegas|140|22.97,-82.39
Peachtree City|584|33.40,-84.60
Châtelet|1160|50.40,4.53
Taastrup|285|55.65,12.30
Pulgaon|13|20.72,78.32
Bollate|235|45.55,9.12
Záběhlice|282|50.06,14.50
Merrillville|360|41.48,-87.33
Villena|382|38.64,-0.87
Zweibrücken|1080|49.25,7.37
Mazarrón|621|37.60,-1.31
Hitchin|30|51.95,-0.28
Shumerlya|597|55.50,46.41
Matinhos|156|-25.83,-48.54
Usilampatti|64|9.97,77.79
La Barca|219|20.29,-102.54
Baturité|122|-4.33,-38.88
Victoria Falls|2235|-17.93,25.83
Puzhathi|369|11.90,75.39
Rājāsan|20|23.85,90.27
Presidente Venceslau|14|-21.88,-51.84
Tchéboa|1751|9.03,13.18
Ōzu|420|32.88,130.87
Praya|654|-8.71,116.27
Saint Cloud|322|28.25,-81.28
Briton Ferry|752|51.63,-3.82
Hoddesdon|30|51.76,-0.01
Perunād|369|8.95,76.64
N’diareme limamoulaye|115|14.78,-17.38
Tamura|769|37.43,140.60
Xã Long Hải|8|10.39,107.24
Kāramadai|64|11.24,76.96
Lębork|605|54.54,17.75
Tunceli|1724|39.10,39.54
Bridlington|30|54.08,-0.19
Akçakoca|1186|41.09,31.12
Nusle|282|50.06,14.44
Giddalūr|177|15.37,78.93
La Porte|131|29.67,-95.02
Milange|781|-16.10,35.77
Ndouci|1405|5.86,-4.76
Tortosa|182|40.81,0.52
Puqiakeqi|75|37.32,79.71
San Pablo Autopan|189|19.36,-99.66
Atmakūr|177|15.88,78.59
Pāppinisshēri|369|11.96,75.34
Iyo|583|33.75,132.70
Promissão|14|-21.54,-49.86
Poço Redondo|455|-9.80,-37.68
Juara|495|-11.26,-57.52
Heqiao|28|34.45,116.90
Vijāpur|45|23.56,72.75
Āq Qalā|1016|37.01,54.46
Laranjal do Jari|581|-0.83,-52.51
Alhaurín de la Torre|444|36.66,-4.56
Tangkak|367|2.27,102.55
Bell Ville|143|-32.63,-62.69
Prince Albert|959|53.20,-105.77
Rāwatsār|94|29.27,74.40
Moussoro|2307|13.64,16.49
Barneveld|1238|52.14,5.58
Magaria|841|13.00,8.91
Korsakov|1167|46.63,142.78
Tiassalé|1405|5.90,-4.82
Ieper|563|50.85,2.89
Dubrājpur|65|23.79,87.38
Panjakent|934|39.50,67.61
La Asunción|1104|11.03,-63.86
Carini|471|38.13,13.18
Greven|317|52.09,7.59
Goryachevodskiy|664|44.02,43.09
El Affroun|818|36.47,2.63
Smarhoń|759|54.48,26.40
Slavuta|931|50.30,26.87
Fāyīd|668|30.31,32.31
Samut Songkhram|2308|13.41,100.00
Karumattampatti|64|11.11,77.18
Zalinjay|2309|12.91,23.47
Ciudad Melchor Múzquiz|421|27.88,-101.52
University City|616|38.66,-90.31
A Yun Pa|575|13.40,108.44
Lage|317|51.99,8.79
Albany|124|-35.03,117.88
Jalālābād|102|27.73,79.66
Sopot|605|54.44,18.56
Helsingør|285|56.04,12.61
Ubajara|122|-3.85,-40.92
Ouro Preto do Oeste|546|-10.75,-62.22
Sabanagrande|271|10.79,-74.76
New Amsterdam|2310|6.25,-57.52
Notsé|1758|6.95,1.17
Nanuque|110|-17.84,-40.35
Jaguariaíva|156|-24.24,-49.71
Yecla|621|38.61,-1.11
Charqueadas|217|-29.95,-51.63
Māranchēri|369|10.74,75.97
Parnarama|343|-5.68,-43.09
Diriamba|2311|11.86,-86.24
Prado|111|-17.34,-39.22
Romans-sur-Isère|572|45.05,5.07
Xangongo|1497|-16.74,14.97
Zarzal|123|4.40,-76.07
Podaturpet|64|13.28,79.49
Gero|708|35.80,137.23
Denai Alam|380|3.16,101.52
Sibu Jaya|707|2.24,111.97
Alam Damai|223|3.06,101.74
Bukit Kerinchi|223|3.11,101.67
Oke Ila|661|7.95,4.98
Malakwal City|11|32.55,73.21
Shu‘fāţ|1300|31.82,35.23
Oeiras|579|38.69,-9.31
Arima|2312|10.64,-61.28
Magu|296|-2.59,33.45
Shtime|1960|42.43,21.04
Podujeva|544|42.91,21.19
Dragash|1260|42.03,20.65
Uelzen|580|52.96,10.57
Curralinho|215|-1.81,-49.80
Smíchov|282|50.07,14.40
Nishihara|852|26.25,127.74
Marijampolė|2313|54.56,23.35
Mlimba|623|-8.80,35.82
Yizhuang|28|34.16,117.59
Padre Bernardo|208|-15.17,-48.28
Niquelândia|208|-14.47,-48.46
Baiyang|1|30.82,108.61
Changling|1|30.77,108.48
Ez Zahra|1500|36.75,10.31
Kaizu|708|35.20,136.64
Chipinge|1075|-20.19,32.62
Garoua|1751|9.30,13.40
Gul’kevichi|357|45.35,40.69
Al Burayj|700|31.44,34.40
Hoogvliet|364|51.86,4.36
Khangah Dogran|11|31.83,73.62
Yepocapa|1636|14.50,-90.95
Sungai Lalang|552|5.70,100.51
Peruvallur|369|11.10,75.93
Arzano|349|40.91,14.27
Rairangpur|267|22.27,86.17
Sīrkāzhi|64|11.24,79.74
San Pedro Alcántara|444|36.49,-4.99
Qīdar|767|36.11,48.59
Djamaa|2243|33.53,5.99
Saint-Raphaël|362|43.42,6.77
Santa Cruz|1118|-34.64,-71.37
Miaoyu|1|30.87,109.65
Wedel|995|53.58,9.70
Simav|1211|39.09,28.98
Upper Arlington|346|39.99,-83.06
Torrington|1357|41.80,-73.12
Kichha|571|28.91,79.52
Tianzhong|35|23.86,120.59
Jalajala|345|14.35,121.32
Piskent|1194|40.90,69.35
Date|154|42.47,140.87
Accrington|30|53.75,-2.36
Saint-Leu|1324|-21.17,55.29
Cieza|621|38.24,-1.42
Kahoku|626|36.76,136.71
Chambishi|453|-12.63,28.05
Dedza|294|-14.38,34.33
San Isidro|810|9.37,-83.70
Azogues|2281|-2.74,-78.85
Sabana de Mendoza|1019|9.43,-70.77
Bernau bei Berlin|1212|52.68,13.59
Sōma|769|37.79,140.93
Newala|1392|-10.93,39.30
Saïoua|682|6.49,-6.28
Inver Grove Heights|697|44.85,-93.04
Spišská Nová Ves|1073|48.94,20.56
Tuttlingen|497|47.98,8.82
São José do Belmonte|187|-7.86,-38.76
Cumberland|1195|41.97,-71.43
Curumaní|601|9.20,-73.54
Kathu|1766|7.92,98.33
Bayview-Hunters Point|79|37.73,-122.38
La Unión|486|-5.40,-80.74
Sinop|2314|42.03,35.16
Rivadavia|1521|-33.19,-68.46
Hebbagodi|33|12.83,77.68
Bentley|30|53.53,-1.15
Chēmanchēri|369|11.40,75.72
Erāttupetta|369|9.69,76.78
Ixmiquilpan|981|20.48,-99.22
Pleasant Hill|79|37.95,-122.06
Eruwa|83|7.54,3.42
Rāmdurg|33|15.95,75.30
Selama|410|5.22,100.69
Rishton|880|40.36,71.28
Taikoo Shing|2303|22.29,114.22
Aqsay|823|51.17,53.00
Pontault-Combault|141|48.80,2.61
Vidin|2315|43.99,22.88
Atbasar|1344|51.81,68.36
Stow|346|41.16,-81.44
Lauderdale Lakes|322|26.17,-80.21
Ninove|563|50.83,4.03
Santa Fé do Sul|14|-20.21,-50.93
La Vergne|441|36.02,-86.58
Targovishte|2316|43.25,26.57
Lanciano|1511|42.23,14.39
Winter Springs|322|28.70,-81.31
Uddevalla|500|58.35,11.94
Merseburg|1021|51.35,11.99
Six-Fours-les-Plages|362|43.09,5.82
Narang Mandi|11|31.90,74.52
Rapperswil|1794|47.23,8.82
Jāmadoba|238|23.72,86.40
Joliette|173|46.02,-73.42
Périgueux|963|45.19,0.71
Amnat Charoen|2317|15.86,104.63
Dungun|673|4.78,103.42
Dupnitsa|2138|42.26,23.12
Mokambo|134|-12.43,28.35
Beja|2318|38.01,-7.86
Bromsgrove|30|52.34,-2.06
Yau Tong|2029|22.30,114.24
Aznakayevo|261|54.86,53.08
Merritt Island|322|28.36,-80.69
Lichfield|30|52.68,-1.83
Gorinchem|364|51.84,4.97
Humansdorp|305|-34.03,24.77
Janīn|1300|32.46,35.30
Safidon|232|29.41,76.67
Aurillac|572|44.93,2.44
Al Waqf|630|26.09,32.42
Theunissen|539|-28.41,26.70
Tudela|1129|42.06,-1.60
Teresa|345|14.56,121.22
Uster|694|47.35,8.72
Awa|955|34.09,134.28
Sitten|2319|46.23,7.36
Ojiya|393|37.30,138.80
Czechowice-Dziedzice|901|49.91,19.00
La Guardia|1104|11.00,-64.02
West Little River|322|25.86,-80.24
Geel|563|51.17,4.99
Kutum|996|14.20,24.67
Brunswick|346|41.24,-81.84
Azuqueca de Henares|1252|40.57,-3.27
La Vela de Coro|1010|11.46,-69.57
Rheinfelden|497|47.56,7.79
Tādif|145|36.35,37.53
Abinsk|357|44.87,38.16
Cartierville|173|45.53,-73.70
Bolārum|42|17.56,78.35
Homagama|473|6.84,80.00
Bareli|148|23.00,78.23
Al Maḩmūdīyah|846|31.18,30.52
Huangdi|75|38.81,77.45
Erāmala|369|11.69,75.59
Ti Port-de-Paix|866|19.93,-72.83
Itapemirim|574|-21.01,-40.83
Taoyuan|48|26.23,100.56
Rio Pardo|217|-29.99,-52.38
Shikārpūr|102|28.28,78.01
Haitou|97|19.51,108.95
Namerikawa|693|36.76,137.36
Sankeshwar|33|16.26,74.48
Fraccionamiento Real Palmas|288|25.90,-100.16
Boca do Acre|135|-8.75,-67.40
Guxi|1|30.33,105.87
San Dimas|79|34.11,-117.81
Salgótarján|2320|48.10,19.80
Okunoya|946|36.28,140.42
Mascouche|173|45.75,-73.60
Mirabel|173|45.65,-74.08
Esposende|1187|41.54,-8.78
Monroe|347|34.99,-80.55
Bejuma|190|10.17,-68.26
Queen Creek|188|33.25,-111.63
Pīrgaaj|312|25.86,88.36
Caivano|349|40.96,14.31
San Miguel Topilejo|15|19.20,-99.14
Úbeda|444|38.01,-3.37
San José de Metán|573|-25.50,-64.97
Santa Cruz del Sur|789|20.72,-78.00
Steinfurt|317|52.15,7.34
Uden|1038|51.66,5.62
Barcellona Pozzo di Gotto|471|38.15,15.21
Kaneohe|780|21.40,-157.80
Nakhon Phanom|2321|17.41,104.78
Gahanna|346|40.02,-82.88
Malakwal|11|32.55,73.21
Curridabat|810|9.91,-84.04
Leawood|719|38.97,-94.62
Swadlincote|30|52.77,-1.56
Dinskaya|357|45.22,39.23
Mildura|53|-34.19,142.16
Thabazimbi|940|-24.59,27.41
Bājitpur|20|24.22,90.95
Yeonil|598|36.00,129.32
Nakamura|817|32.98,132.93
Ōizumi-gakuenchō|23|35.77,139.59
Tage'erqi|75|38.55,77.26
Karjat|13|18.91,73.32
Wujia|1|29.63,105.39
Maddaloni|349|41.04,14.38
Burriana|382|39.89,-0.08
Jangheung|928|34.68,126.91
Satun|2322|6.62,100.07
Owasso|446|36.27,-95.85
Longqiao|1|29.71,107.29
Baltiysk|617|54.65,19.91
Derry Village|1566|42.89,-71.31
Sighișoara|1117|46.22,24.79
Bakhtiyārpur|183|25.46,85.53
Tibiri|762|13.56,7.05
Sundbyberg|210|59.36,17.97
Bagasra|45|21.49,70.96
Tecpán Guatemala|1636|14.76,-90.99
Bāft|522|29.23,56.60
Mandaguari|156|-23.52,-51.68
Makouda|1590|36.79,4.06
Capela|455|-10.50,-37.05
Karabulak|1283|43.31,44.90
Wuying|72|35.01,105.90
Villiappally|369|11.62,75.63
Logīya|2086|11.73,40.98
Trëkhgornyy|272|54.82,58.45
Zhmerynka|807|49.04,28.11
Sassandra|729|4.95,-6.09
Cahul|2323|45.90,28.20
Miercurea-Ciuc|2274|46.35,25.80
Uonuma|393|37.24,138.96
Halle|563|50.73,4.23
Třebíč|2081|49.21,15.88
Aymanam|369|9.61,76.50
Gerāsh|260|27.67,54.14
Neuilly-sur-Marne|141|48.85,2.55
Frankston East|53|-38.13,145.13
Orange|914|40.77,-74.23
Nurlat|261|54.43,50.81
Central Islip|31|40.79,-73.20
Lianhua|72|35.06,105.79
San Vicente|810|9.96,-84.05
San Vicente de Moravia|810|9.96,-84.05
Paz de Ariporo|1271|5.88,-71.89
Adrano|471|37.66,14.83
Bela Vista de Goiás|208|-16.97,-48.95
Hoboken|563|51.18,4.35
Ye|657|15.25,97.86
Gorizia|1140|45.94,13.62
Victoriaville|173|46.05,-71.97
Char Bhadrāsan|20|23.31,90.23
Zharkent|1534|44.17,80.01
Ungheni|2324|47.21,27.80
Minas de Matahambre|1204|22.59,-83.95
Kuji|892|40.19,141.77
Brant|103|43.13,-80.35
Balingen|497|48.28,8.85
’Aïn Merane|1234|36.16,0.97
Norristown|198|40.12,-75.34
Rio Negro|156|-26.11,-49.80
Itaporanga d'Ajuda|455|-11.00,-37.31
Tucacas|1010|10.79,-68.33
Margate|87|-30.86,30.37
Elmina|1119|5.08,-1.35
Ostrogozhsk|306|50.87,39.08
Macuelizo|2120|15.31,-88.54
Nong Bua Lamphu|2325|17.20,102.44
Paxtaobod|414|40.93,72.50
Angamāli|369|10.19,76.39
Empoli|756|43.72,10.95
Boyarka|1130|50.32,30.30
Mechraa Bel Ksiri|186|34.57,-5.96
Gotō|702|32.68,128.81
Nema Kunku|1634|13.25,-15.88
São Domingos do Maranhão|343|-5.58,-44.39
Villianur|464|11.91,79.76
Pila|345|14.23,121.36
Maravatío de Ocampo|416|19.89,-100.44
Miramar|514|-38.27,-57.84
Porsgrunn|2076|59.14,9.66
Cherchell|1942|36.60,2.19
Liévin|1029|50.42,2.78
Agen|963|44.20,0.62
Seelze|580|52.40,9.59
Lālsot|94|26.56,76.33
Mehidpur|148|23.49,75.66
Kondopoga|921|62.20,34.27
Ferreñafe|498|-6.64,-79.79
Felling|30|54.95,-1.57
Ōdachō-ōda|1144|35.19,132.51
Hirara|852|24.80,125.30
Mãe do Rio|215|-2.05,-47.55
Police|720|53.55,14.57
São Joaquim de Bicas|110|-20.05,-44.27
Kaoma|1562|-14.78,24.80
Barra Bonita|14|-22.49,-48.56
Hādīshahr|230|38.85,45.66
Sainte-Marie|1324|-20.90,55.55
Cottonwood Heights|1107|40.62,-111.81
Gojō|755|34.35,135.70
Soyāgaon|13|20.55,74.51
Tábor|1657|49.41,14.66
Ranipur|17|27.29,68.51
Kinel’|283|53.23,50.63
Chalinze|962|-6.64,38.35
Gallatin|441|36.39,-86.45
Afurada de Baixo|994|41.14,-8.65
Formigine|721|44.57,10.85
Same|1086|-4.07,37.73
Sāngola|13|17.44,75.19
Tsuma|710|32.10,131.40
Kangasala|974|61.46,24.08
Manapla|620|10.96,123.12
Mātuail|20|23.71,90.46
Czeladź|901|50.32,19.08
Wavre|1160|50.72,4.60
Staraya Russa|1081|58.00,31.36
Isingiro|1090|-0.87,30.83
Xinmiao|1|29.66,107.05
Kunwi|598|36.23,128.57
Houma|760|29.60,-90.72
Franconville|141|48.98,2.23
Rubidoux|79|34.00,-117.41
Sāqultah|956|26.66,31.67
Sertânia|187|-8.07,-37.26
Nova Cruz|358|-6.48,-35.43
Lautaro|1034|-38.53,-72.44
São Desidério|111|-12.36,-44.97
Vedaraniyam|64|10.37,79.85
Bimbila|629|8.85,0.06
Alghero|1352|40.56,8.32
Kochani|2326|41.92,22.41
Utmanzai|62|34.19,71.76
Zhelou|67|24.97,105.82
Beruwala|473|6.48,79.98
Aoji-ri|830|42.52,130.40
Varberg|1847|57.11,12.25
Göksun|738|38.02,36.50
Kuruvattūr|369|11.34,75.84
Katsuren-haebaru|852|26.33,127.87
Blagoveshchensk|293|55.04,55.98
Mahrīz|612|31.58,54.44
San Nicolas|1261|18.17,120.60
Pórticos de San Antonio|160|32.44,-117.03
Atami|396|35.09,139.05
Starokostyantyniv|931|49.76,27.21
Mugnano di Napoli|349|40.91,14.21
Saraqib|1453|35.86,36.81
Serra do Ramalho|111|-13.54,-43.58
Ferdowsīyeh|41|35.60,51.06
Douz|2327|33.47,9.02
Collinwood|346|41.56,-81.57
Razzakov|2328|39.84,69.53
Muddebihāl|33|16.34,76.13
Victoria|1486|14.94,-87.39
Çay|999|38.59,31.03
Pangururan|119|2.61,98.70
Glendale Heights|113|41.91,-88.06
Navāpur|13|21.16,73.79
Naranjito|109|-2.17,-79.47
Ladispoli|130|41.95,12.07
Bayt al Faqīh|423|14.52,43.32
Pioltello|235|45.50,9.33
Goiatuba|208|-18.01,-49.35
Gelemso|638|8.82,40.52
Ābīy Ādī|637|13.56,38.97
Zaida|62|34.06,72.47
Meppen|580|52.69,7.29
Ambatolampy|973|-19.38,47.42
Ấp Long Thạnh|633|10.76,105.27
San Antero|599|9.37,-75.76
Herrenberg|497|48.60,8.87
Khāchrod|148|23.42,75.28
Butte|1531|46.00,-112.53
Rehoboth|2329|-23.32,17.09
Pandaan|95|-7.65,112.69
Dana Point|79|33.47,-117.70
Curaçá|111|-8.99,-39.91
Imishli|2330|39.87,48.06
Gafargaon|1070|24.43,90.56
Yanamalakuduru|177|16.49,80.67
Benton|1148|34.56,-92.59
Malajkhand|148|22.05,80.72
Szekszárd|2331|46.35,18.71
Vestavia Hills|1110|33.45,-86.79
Oświęcim|385|50.03,19.21
Totton|30|50.92,-1.49
La Presa|79|32.71,-117.00
Ágioi Anárgyroi|457|38.03,23.72
Dzierżoniów|449|50.73,16.65
Râs el Aïoun|896|35.67,5.65
Oakton|644|38.88,-77.30
Caja Seca|174|9.14,-71.07
Vapi INA|45|20.36,72.93
São Luís de Montes Belos|208|-16.52,-50.37
Kunigal|33|13.02,77.03
Rovereto|1501|45.89,11.04
Sambir|325|49.52,23.20
Kadūr|33|13.55,76.01
Tobelo|1121|1.73,128.01
Chelambra|369|11.15,75.87
Xintian|1|30.70,108.40
Hamīrpur|102|25.96,80.15
Águilas|621|37.41,-1.58
Slavgorod|485|53.00,78.65
Bordj Ghdir|1312|35.90,4.90
Risod|13|19.98,76.79
Kokrajhar|334|26.40,90.27
Kālka|1250|30.84,76.94
Fusō|129|35.36,136.91
Irvine|489|55.62,-4.66
Đông Phú|250|15.67,108.22
Papenburg|580|53.08,7.42
Zhuxi|1|29.54,105.67
San Juan Nepomuceno|344|9.95,-75.08
Palmeira|156|-25.43,-50.01
Remedios|1002|22.49,-79.55
Mawlamyinegyunn|1035|16.38,95.26
Rio Preto da Eva|135|-2.70,-59.70
Kāgal|13|16.58,74.32
Kempen|317|51.36,6.42
Ahuachapán|2332|13.92,-89.84
Guaratuba|156|-25.88,-48.57
Bako|1142|5.78,36.57
Rolleston|688|-43.58,172.38
Argyroúpoli|457|37.91,23.75
Fereydūn Kenār|985|36.68,52.52
Pārassāla|64|8.34,77.15
Chester|198|39.85,-75.36
Cullinan|26|-25.67,28.52
Almeirim|215|-1.52,-52.58
Bodø|2333|67.28,14.38
Portão|217|-29.70,-51.24
Quinchía|625|5.34,-75.73
Titlāgarh|267|20.29,83.15
Kushva|216|58.29,59.75
Ranam|830|41.71,129.68
Mount Vernon|399|48.42,-122.33
Anloga|1434|5.79,0.90
Aragua de Barcelona|386|9.46,-64.83
Piombino|756|42.93,10.53
Biharamulo|1369|-2.63,31.31
Coatzintla|670|20.49,-97.47
Salto|514|-34.29,-60.25
Begamganj|148|23.60,78.34
Nagalapuram|177|13.39,79.80
Aliaga|607|15.50,120.84
Jāmkhed|13|18.74,75.31
Salisbury|347|35.67,-80.47
Geldern|317|51.52,6.32
Asilah|309|35.47,-6.03
Pomerode|456|-26.74,-49.18
Almada|1520|38.68,-9.16
Dīvāndarreh|784|35.91,47.02
Riviera Beach|322|26.78,-80.06
Ust’-Dzheguta|1491|44.08,41.98
Cazombo|935|-11.90,22.90
Cazombo|1294|-8.73,15.37
Fadhigaradle|608|6.18,45.30
Āykel|627|12.55,37.07
Neefkuceliye|608|6.55,45.39
Lushoto|725|-4.78,38.28
Kramatorsk|354|48.73,37.57
Itaíba|187|-8.95,-37.42
Liushan|27|36.45,118.76
Letchworth Garden City|30|51.98,-0.23
Auderghem|319|50.82,4.43
Longfeng|1|29.82,106.43
Kornwestheim|497|48.86,9.19
Lüfeng|1|29.86,105.97
Dipayal|1138|29.26,80.94
Orangevale|79|38.68,-121.23
Elampalloor|369|8.96,76.67
Oswego|113|41.68,-88.35
Yawa|75|37.41,79.51
Jayamkondacholapuram|64|11.21,79.36
Matões|343|-5.52,-43.20
Eldorado dos Carajás|215|-6.10,-49.36
Ahouanou|1405|5.51,-4.86
El Mirage|188|33.61,-112.32
Somanda|972|-3.37,33.95
Tabount|1615|30.90,-6.92
West Lake Sammamish|399|47.58,-122.10
Ocotal|2334|13.63,-86.47
Chelmsford|466|42.60,-71.37
Tudiyalūr|64|11.08,76.94
Ālankōd|369|10.75,76.03
Bay City|475|43.59,-83.89
Jülich|317|50.92,6.36
Quthing|2335|-30.40,27.70
Tōon|583|33.79,132.89
Shāhpura|94|27.39,75.96
Réo|1302|12.32,-2.47
Nacogdoches|131|31.60,-94.66
Shrewsbury|466|42.30,-71.71
McMinnville|467|45.21,-123.20
Dakota Ridge|425|39.62,-105.14
Moose Jaw|959|50.40,-105.53
Chorley|30|53.65,-2.62
Zuwarah|1436|32.93,12.08
Leer|580|53.23,7.46
Navan|318|53.65,-6.68
IJsselstein|743|52.02,5.04
Wushan|27|36.25,118.84
Sabá|1557|15.47,-86.25
Itiúba|111|-10.69,-39.85
Wakkanai|154|45.41,141.67
Nagua|2336|19.38,-69.85
Elayavur|369|11.89,75.41
Ceerigaabo|2337|10.62,47.37
Dalton|584|34.77,-84.97
Guledagudda|33|16.05,75.79
Baclaran|345|14.53,120.99
Wembesi|87|-29.05,29.78
Corinto|847|3.17,-76.26
Beni Tamou|818|36.54,2.82
Bicester|30|51.90,-1.15
Haywards Heath|30|51.00,-0.10
Olney|517|39.15,-77.07
Whittlesea|305|-32.18,26.82
North Providence|1195|41.85,-71.47
Miguel Alves|363|-4.17,-42.90
Nzega|1703|-2.48,29.56
Hadjout|1942|36.51,2.41
Iramallūr|369|10.06,76.57
Kandoeng|376|11.29,104.84
Strumica|2338|41.44,22.64
Limburg an der Lahn|469|50.38,8.05
Luuq|1823|3.80,42.54
Parras de la Fuente|421|25.44,-102.18
Newark|1844|39.68,-75.75
Oak Hill|644|38.93,-77.40
Hikiso|755|34.54,135.74
Deer Park|131|29.71,-95.12
Tai Kok Tsui|1931|22.32,114.16
Madruga|1863|22.91,-81.86
Villajoyosa|382|38.51,-0.23
Casalecchio di Reno|721|44.48,11.27
Olivais|579|38.77,-9.11
Piro|183|25.33,84.40
Akwatia|1339|6.04,-0.81
Knokke-Heist|563|51.35,3.27
Concórdia do Pará|215|-2.00,-47.95
Guskhara|65|23.49,87.73
Bla|1135|12.95,-5.76
Braço do Norte|456|-28.27,-49.17
Shuangjiang|1|30.22,105.75
General Mariano Alvarez|345|14.29,121.00
Antiguo Cuscatlán|1482|13.66,-89.25
Azzaba|1219|36.74,7.11
Puerto Rico|1272|1.91,-75.16
Nowy Targ|385|49.48,20.03
Umreth|45|22.70,73.12
Penticton|459|49.48,-119.59
Caracal|1924|44.12,24.35
Américo Brasiliense|14|-21.72,-48.10
Narsīpatnam|177|17.67,82.61
Gurupá|215|-1.41,-51.64
Bahjoi|102|28.40,78.63
Jaguarari|111|-10.26,-40.20
Várzea da Palma|110|-17.60,-44.73
Holland|475|42.79,-86.11
Dharmābād|13|18.89,77.85
Schio|978|45.71,11.36
Baboua|1834|5.80,14.83
San Isidro|189|19.34,-98.95
Zacatlán|180|19.94,-97.96
Panadura|473|6.71,79.90
Kashmor|17|28.43,69.58
Ylöjärvi|974|61.56,23.60
Marmaris|1664|36.85,28.27
Schwedt (Oder)|1212|53.06,14.28
Sakhnīn|1783|32.87,35.30
Jaguaribe|122|-5.89,-38.62
Barreirinha|135|-2.79,-57.07
Puebloviejo|594|10.99,-74.28
Shuanghekou|1|30.75,108.37
Hermosa|607|14.83,120.51
Goch|317|51.68,6.16
Vemalwāda|42|18.47,78.87
Colgong|183|25.26,87.23
Kalāleh|1016|37.38,55.49
Artëmovskiy|216|57.35,61.87
Krasnoznamensk|1027|55.60,37.05
Nakaloke|1563|1.15,34.15
Palmerston|1398|-12.49,130.98
Mie|614|32.97,131.58
L'Aquila|1511|42.35,13.40
Bāsudebpur|267|21.12,86.73
Sainte-Geneviève-des-Bois|141|48.65,2.32
Juticalpa|1393|14.66,-86.22
Maubeuge|1029|50.28,3.97
Kuala Tungkal|483|-0.82,103.46
Kayanza|2339|-2.92,29.63
Pitangueiras|14|-21.01,-48.22
Corsico|235|45.43,9.11
Tabanan|450|-8.54,115.13
Rājākhera|94|26.90,78.17
Penha|456|-26.77,-48.65
Northbrook|113|42.13,-87.83
Araçoiaba da Serra|14|-23.51,-47.61
Colíder|495|-10.82,-55.45
Hilliard|346|40.03,-83.16
Unión de Reyes|1361|22.80,-81.54
Vác|1836|47.78,19.14
Ono|970|35.98,136.49
Hailākāndi|334|24.68,92.56
Wenatchee|399|47.42,-120.31
Puerto Cabezas|2340|14.04,-83.39
Shōbara|274|34.85,133.02
Jagatsinghapur|267|20.26,86.17
Mount Hagen|2341|-5.86,144.23
Schoten|563|51.25,4.50
Petrovsk|374|52.31,45.39
Fuxing|1|29.82,106.56
Katima Mulilo|2342|-17.50,24.28
Beni Douala|1590|36.62,4.08
Pitoa|1751|9.38,13.50
Dowlatābād|204|32.80,51.70
Lebaksiu|179|-7.05,109.14
Jerantut|548|3.94,102.36
Higashinozoe|209|34.72,134.88
Tangyan|1200|22.49,98.39
Alipur|11|29.38,70.91
Peixoto de Azevedo|495|-10.22,-54.98
Sonsón|147|5.71,-75.31
Ostfildern|497|48.73,9.25
West Fargo|1518|46.87,-96.90
Fair Lawn|914|40.94,-74.13
Maromandia|2219|-14.22,48.08
Morro do Chapéu|111|-11.55,-41.16
Kennesaw|584|34.02,-84.62
Labuan|159|-6.38,105.83
Aïn Taya|126|36.79,3.29
Sicuani|669|-14.27,-71.23
Modřany|282|50.01,14.41
Ubari|2343|26.59,12.78
Cachoeira|111|-12.60,-38.97
Áno Liósia|457|38.08,23.70
Lagdo|1751|9.06,13.67
Maruoka|970|36.15,136.27
Gevrai|13|19.26,75.75
Bitam|1826|2.08,11.50
Sant'Antimo|349|40.94,14.23
Bauan|345|13.79,121.01
New City|31|41.15,-73.99
Mussende|1134|-10.51,16.02
Wednesfield|30|52.60,-2.09
Long Beach|31|40.59,-73.66
Caçapava do Sul|217|-30.51,-53.48
Dianra|1592|8.94,-6.25
Bāgh|426|33.98,73.78
Bay|345|14.18,121.29
Ospino|1198|9.30,-69.45
Mlonggo|179|-6.53,110.70
Madikeri|33|12.43,75.74
Mulleriyawa|473|6.93,79.93
Biltine|2122|14.53,20.93
Fürstenwalde|1212|52.36,14.06
Kopāganj|102|26.02,83.57
Chilibre|703|9.15,-79.62
Ban Ratsada|1766|7.91,98.40
Fürstenfeldbruck|213|48.18,11.25
Richmond|490|37.75,-84.29
Venaria Reale|372|45.13,7.63
Acornhoek|940|-24.59,31.09
Olot|182|42.18,2.49
Ostróda|1267|53.70,19.96
As Sūkī|1004|13.32,33.88
Třinec|917|49.68,18.67
Prachuap Khiri Khan|1469|11.82,99.78
Erding|213|48.31,11.91
Pontevedra|514|-34.75,-58.70
Suitland-Silver Hill|517|38.85,-76.93
Chillum|517|38.96,-76.99
Bray|318|53.20,-6.10
Delījān|590|33.99,50.68
Ribeirão|187|-8.51,-35.38
Chamrān|378|30.71,49.16
Bagnolet|141|48.87,2.42
Hàm Ninh|633|10.18,104.05
Bafatá|2344|12.17,-14.66
Severoural’sk|216|60.15,59.95
Thāna Bhawan|102|29.59,77.42
Lagos|1848|37.10,-8.67
Zhangatas|766|43.56,69.73
Jetafe|333|10.15,124.15
Pūndri|232|29.76,76.56
Otjiwarongo|2345|-20.46,16.65
Vagholi|13|18.58,73.98
Ayagoz|889|47.96,80.43
Castelo Branco|2346|39.82,-7.49
Mukah|707|2.89,112.09
Ikaruga|209|34.83,134.58
Foster City|79|37.56,-122.27
Neuchâtel|2258|46.99,6.93
Almendralejo|1345|38.68,-6.41
San Luis|607|15.04,120.79
Urbano Santos|343|-3.21,-43.40
Watari|298|38.03,140.85
Chand Chaur|183|25.73,85.79
Mawang|1|28.89,108.95
Naudero|17|27.67,68.36
Montcada i Reixac|182|41.48,2.18
Shetan|1|29.99,107.62
Fairborn|346|39.82,-84.02
Menlo Park|79|37.45,-122.18
Chimbarongo|1118|-34.71,-71.04
Birmitrapur|267|22.40,84.77
Voznesensk|624|47.56,31.34
Sitionuevo|594|10.78,-74.72
Exu|187|-7.51,-39.72
Yamanashi|1196|35.67,138.70
Monteiro|383|-7.89,-37.12
Cibolo|131|29.56,-98.23
Chaksu|94|26.61,75.95
Bloemhof|746|-27.65,25.61
Yablonovskiy|1382|44.99,38.94
Campbell River|459|50.02,-125.24
Lawndale|79|33.89,-118.35
Kandana|473|7.05,79.89
Orodara|352|10.98,-4.92
La Sebala du Mornag|1500|36.68,10.29
Sidi Abid|918|34.70,10.70
Darsi|177|15.77,79.68
Francavilla Fontana|854|40.53,17.59
Kizilyurt|508|43.20,46.87
Korschenbroich|317|51.19,6.51
Ciudad Vieja|2146|14.52,-90.76
Hinesville|584|31.85,-81.60
Zaidpur|102|26.83,81.33
Kolín|1854|50.03,15.20
Nartkala|1028|43.55,43.85
Istra|1027|55.92,36.87
Harrismith|539|-28.27,29.13
Riachão do Jacuípe|111|-11.81,-39.39
Bengkayang|445|0.83,109.44
Epe|1238|52.35,5.98
Waxahachie|131|32.39,-96.85
Namhkam|1200|23.83,97.68
Gökdepe|1875|38.16,57.96
St. Charles|517|38.61,-76.92
Remuna|267|21.53,86.87
Puthenvelikara|369|10.19,76.25
Woodridge|113|41.75,-88.05
Āmli|1629|20.28,73.02
Carrollwood|322|28.05,-82.49
Segezha|921|63.75,34.32
El Attaf|1760|36.22,1.67
Loughton|30|52.43,-2.57
La Oroya|639|-11.52,-75.90
Al Mithnab|415|25.86,44.22
Assis Chateaubriand|156|-24.42,-53.52
San Sebastián de Mariquita|562|5.20,-74.89
Le Port|1324|-20.94,55.29
Ourilândia do Norte|215|-6.75,-51.08
Shiroishi|298|38.00,140.62
Zima|491|53.92,102.04
Macuba|1256|-2.29,29.19
Tondano|634|1.31,124.91
Poconé|495|-16.26,-56.62
Alcabideche|579|38.73,-9.41
Kaka|1875|37.35,59.61
Guaíra|156|-24.08,-54.25
Soo|511|31.65,130.99
Santiago Atitlán|2155|14.64,-91.23
Anūpgarh|94|29.19,73.21
Beigang|35|23.57,120.30
Ziniaré|2301|12.58,-1.30
Dupax Del Norte|1274|16.31,121.11
Estreito|343|-6.56,-47.44
São Luiz Gonzaga|217|-28.41,-54.96
Niangoloko|1527|10.28,-4.92
Dobryanka|326|58.46,56.41
João Câmara|358|-5.54,-35.82
Mohnyin|1673|24.78,96.37
Beidou|35|23.87,120.52
Shuangfeng|1|30.02,106.43
Cravinhos|14|-21.34,-47.73
Myszków|901|50.58,19.32
Lier|563|51.13,4.57
Ramotswa|2011|-24.87,25.87
Calpulalpan|1723|19.59,-98.57
Çeşme|100|38.33,26.31
Dietzenbach|469|50.01,8.78
Vaḩīdīyeh|41|35.71,51.47
Zgorzelec|449|51.15,15.01
Salāya|45|22.31,69.60
Idangansālai|64|11.63,77.99
Verkhniy Ufaley|272|56.05,60.23
Kerki|1052|37.84,65.21
Elk Grove Village|113|42.00,-87.97
Capim Grosso|111|-11.38,-40.01
Maragogi|311|-9.01,-35.22
Kampong Speu|2347|11.45,104.52
Saumur|832|47.26,-0.08
Pekin|113|40.57,-89.64
Socorro|131|31.65,-106.30
Kosamba|45|21.46,72.96
Kakuda|298|37.97,140.77
Gerisek|367|2.21,102.71
Palmeira das Missões|217|-27.90,-53.31
Casale Monferrato|372|45.13,8.45
Araguatins|864|-5.65,-48.11
Robertson|61|-33.80,19.89
Manghit|816|42.12,60.06
Basavana Bāgevādi|33|16.57,75.97
Elmont|31|40.70,-73.71
Hotaka|751|36.34,137.88
Khvāf|132|34.57,60.14
Biarritz|963|43.48,-1.56
Aranda de Duero|876|41.67,-3.69
Muhammadābād|102|25.62,83.76
Mtubatuba|87|-28.42,32.18
Cramlington|30|55.09,-1.59
Trebinje|1092|42.71,18.34
Xiongjia|1|30.90,108.43
Adelanto|79|34.58,-117.41
Lakhyabad|65|23.67,86.67
Tooele|1107|40.53,-112.30
Siaya|2348|0.06,34.29
Fujishiro|946|35.92,140.12
Anserma|625|5.33,-75.79
Golden Glades|322|25.91,-80.20
Marrero|760|29.90,-90.10
Baocheng|97|18.64,109.70
Villa Bisonó|275|19.56,-70.88
Chichigalpa|1468|12.57,-87.03
Koh Kong|2349|11.62,102.98
Jackson|475|42.25,-84.40
Bayandai|75|43.97,81.25
Aya Nagar|18|28.47,77.13
Sibiti|2350|-3.68,13.35
Foothill Farms|79|38.68,-121.35
Gualeguay|1007|-33.14,-59.31
Thị Trấn Lam Sơn|371|19.90,105.41
Umaria|148|23.52,80.84
La Ciotat|362|43.17,5.60
Kirando|871|-7.42,30.60
Vyshhorod|1130|50.58,30.49
Năvodari|849|44.32,28.60
Laâttaouia|323|31.84,-7.31
Primorsko-Akhtarsk|357|46.05,38.18
Bom Jardim|343|-3.54,-45.61
São Lázaro|4|22.20,113.55
Bugembe|1563|0.48,33.24
Béoumi|381|7.67,-5.58
Échirolles|572|45.15,5.71
Catende|187|-8.67,-35.72
El Arrouch|1219|36.65,6.84
Englewood|425|39.65,-104.99
Chanderi|148|24.71,78.14
Copperas Cove|131|31.12,-97.90
Minamikyushu|511|31.35,130.46
Ajānūr|369|12.34,75.09
Prey Veng|2351|11.49,105.33
Kotovsk|886|52.59,41.50
Empangeni|87|-28.76,31.89
Gokwe|1313|-18.20,28.93
Manendragarh|315|23.21,82.20
Ebbw Vale|752|51.78,-3.21
Ciudad Sabinas Hidalgo|288|26.50,-100.18
Newbury|30|51.40,-1.32
Brugherio|235|45.55,9.30
Kamenka|568|53.18,44.05
Taiobeiras|110|-15.81,-42.23
Yarīm|403|14.30,44.38
Pivijay|594|10.46,-74.62
Itzehoe|995|53.92,9.52
Didy|1952|-18.12,48.53
Touros|358|-5.20,-35.46
Oława|449|50.95,17.29
Huntington Station|31|40.85,-73.41
Seaside|79|36.61,-121.85
Rāmgarh|94|28.17,74.98
Kearney|606|40.70,-99.08
Aral|774|46.80,61.66
Redan|584|33.74,-84.16
Kapit|707|2.00,112.93
Manitowoc|534|44.09,-87.66
Bhādāsar|94|28.31,74.29
Asha|272|55.00,57.25
North Watford|30|51.68,-0.39
Zintan|2287|31.93,12.25
Ambodimanga II|2160|-17.27,49.17
Qorasuv|414|40.73,72.89
Esik|2195|43.36,77.45
Villefranche-sur-Saône|572|45.99,4.72
Kahin|1025|6.91,-7.63
Pápa|1993|47.33,17.47
Ronglong|1|29.44,105.45
Goshen|360|41.58,-85.83
Shawei|4|22.52,114.03
Radebeul|530|51.11,13.66
Sidi Slimane Echcharaa|556|34.91,-2.35
Reggane|1869|26.72,0.17
St. Charles|113|41.91,-88.31
Jukui|1|30.64,107.60
El Aouinet|1182|35.87,7.89
Monaco|2352|43.74,7.42
Calbuco|1012|-41.77,-73.13
Greenacres City|322|26.62,-80.13
San Onofre|924|9.74,-75.53
Kiryas Joel|31|41.34,-74.17
San Kamphaeng|1462|18.74,99.12
Itamarandiba|110|-17.86,-42.86
Río Grande|1264|23.83,-103.03
Ndibène Dahra|1549|15.33,-15.48
Imbituva|156|-25.23,-50.60
Badr|24|30.14,31.71
Gyöngyös|2035|47.78,19.93
Marks|374|51.71,46.75
Motosu|708|35.48,136.67
Shingū|194|33.71,130.43
Portadown|788|54.42,-6.44
Jūybār|985|36.64,52.91
Mutuáli|404|-14.87,37.00
Al Başalīyah Baḩrī|701|25.15,32.72
Srvanampatti|64|11.08,77.00
Canicattì|471|37.36,13.85
Miranda|190|10.15,-68.39
Kapan|2353|39.21,46.41
Yokadouma|1406|3.52,15.05
Tumbi|862|-5.07,32.73
Busesa|1563|0.63,33.60
Patrātu|238|23.67,85.30
Bhokar|13|19.22,77.67
Moninnpébougou|1135|14.15,-5.52
Salisbury|517|38.36,-75.60
Douglasville|584|33.75,-84.75
Warrnambool|53|-38.38,142.49
Cheb|2152|50.08,12.37
Aguaí|14|-22.06,-46.98
Nanping|1|29.09,106.99
Minamisatsuma|511|31.39,130.28
Sakumona|155|5.62,-0.05
Farafenni|2354|13.57,-15.60
Security-Widefield|425|38.75,-104.71
Mira Taglio|978|45.43,12.13
’Aïn el Melh|1424|34.84,4.16
Bairro Novo|1187|41.54,-8.41
Sānchor|94|24.75,71.77
General Tinio|607|15.35,121.05
Brighouse|30|53.70,-1.78
Kurumbapet|464|11.94,79.77
Campi Bisenzio|756|43.82,11.13
Achim|580|53.01,9.03
Tanggulangin|95|-7.50,112.70
Feteşti|2207|44.38,27.83
Vitória do Mearim|343|-3.46,-44.87
Tanguá|43|-22.73,-42.71
Wuhe|48|24.86,98.67
Kaimganj|102|27.55,79.34
Kaélé|857|10.11,14.45
Yorii|243|36.12,139.19
Oeiras do Pará|215|-2.00,-49.85
Buyo|729|6.28,-7.00
University Place|399|47.24,-122.55
Awlād Şaqr|667|30.93,31.70
Motherwell|489|55.79,-3.99
Bāmaur|148|26.34,78.10
Heilbron|539|-27.28,27.97
Pagani|349|40.74,14.61
Jānjgīr|315|22.01,82.58
Egra|65|21.90,87.54
Guofu|1|28.85,106.60
Bogo|857|10.73,14.61
Lukaya|185|-0.11,31.85
Eunos|52|1.32,103.90
Pullman|399|46.73,-117.18
Sneek|1485|53.03,5.66
Pilar|2355|-26.86,-58.31
Igrejinha|217|-29.57,-50.79
Bihārīganj|183|25.73,86.99
Pombal|383|-6.77,-37.80
Dikhil|2356|11.10,42.37
Thị Trấn Phố Lu|1435|22.32,104.19
Teutônia|217|-29.45,-51.81
Ticul|273|20.40,-89.53
Arraial do Cabo|43|-22.97,-42.03
Gorna Oryahovitsa|1963|43.13,25.70
Geleen|1492|50.97,5.83
Kardítsa|1360|39.36,21.92
Espinho|1756|41.01,-8.64
Abbiategrasso|235|45.40,8.92
Maassluis|364|51.92,4.25
Tangjin|461|36.89,126.63
Jáltipan de Morelos|670|17.97,-94.71
Gdyel|390|35.78,-0.43
Lincoln|514|-34.87,-61.53
Příbram|1854|49.69,14.01
Yufu|614|33.20,131.38
Asakuchi|427|34.53,133.60
Şarkîkaraağaç|1257|38.08,31.37
Gudermes|883|43.35,46.10
Kameda-honchō|393|37.87,139.11
Bealanana|2219|-14.54,48.75
Abu Suweir-el-Mahatta|667|30.57,32.11
Mushābani|238|22.51,86.46
Babanūsah|1577|11.33,27.80
Udaipur|712|23.53,91.48
Hoi An|250|15.88,108.33
Mörfelden-Walldorf|469|49.99,8.58
Oyim|414|40.82,72.74
Riccione|721|44.00,12.66
Dighwāra|183|25.74,85.01
Ngūr|888|23.54,93.37
Mount Lebanon|198|40.36,-80.05
Garhākota|148|23.78,79.14
Ventspils|2357|57.39,21.56
Bela Cruz|122|-3.05,-40.17
LaSalle|103|42.24,-83.06
Víctor Rosales|1264|22.95,-102.70
Léré|1846|9.64,14.22
Windsor|425|40.48,-104.90
Châtenay-Malabry|141|48.77,2.27
Höxter|317|51.78,9.38
Alabaster|1110|33.24,-86.82
São Sebastião|311|-9.93,-36.55
Sungkai|410|4.00,101.32
Vengola Kizhakkumbāgam|369|10.06,76.48
Jiulongshan|1|31.19,108.25
Itatiaia|43|-22.50,-44.56
Shimoda|817|32.95,132.99
Wijchen|1238|51.81,5.72
Mamun|191|32.28,75.70
Nānjikkottai|64|10.73,79.14
Farmers Branch|131|32.93,-96.90
Oildale|79|35.42,-119.02
Canavieiras|111|-15.68,-38.95
Bijuri|148|23.25,82.12
Kholmsk|1167|47.05,142.05
La Verne|79|34.10,-117.77
Pivdenne|350|46.62,31.10
Maloyaroslavets|802|55.01,36.47
Kaïs|1545|35.49,6.92
Gevelsberg|317|51.32,7.34
Winsen|580|53.36,10.21
Mason|346|39.36,-84.31
Mol|563|51.19,5.12
Åkersberga|210|59.48,18.30
Eastpointe|475|42.47,-82.96
Santana do Acaraú|122|-3.46,-40.21
Ghugus|13|19.94,79.11
Sélibaby|2358|15.16,-12.18
Yōkaichiba|327|35.70,140.55
Setharja Old|17|27.21,68.47
Gillette|1904|44.29,-105.50
Rorainópolis|686|0.95,-60.42
Lenbe|1415|19.71,-72.40
Velikiy Ustyug|855|60.76,46.31
Atebubu|1729|7.76,-0.98
Tārānagar|94|28.67,75.03
Nienburg|580|52.64,9.22
Valparaiso|360|41.47,-87.06
Viernheim|469|49.54,8.58
Midvale|1107|40.61,-111.90
Nepānagar|148|21.45,76.39
Ennepetal|317|51.30,7.36
Stains|141|48.95,2.38
Badarganj|312|25.67,89.05
Prachin Buri|1394|14.05,101.37
Shaqlāwah|193|36.40,44.33
Bādepalli|42|16.75,78.14
Spring Valley|31|41.11,-74.04
Irituia|215|-1.77,-47.44
Ōiso|81|35.32,139.32
Alindao|2359|5.03,21.21
Nautanwa|102|27.43,83.42
Pīrzādagūda|42|17.39,78.59
Kuroda|129|35.35,136.78
Hisua|183|24.83,85.42
Shamshabad|42|17.25,78.42
Vallabh Vidyanagar|45|22.53,72.90
Tamalous|1219|36.84,6.64
Tenosique|775|17.47,-91.42
Cícero Dantas|111|-10.60,-38.38
Erraguntla|177|14.64,78.54
Rome|31|43.21,-75.46
Sebdou|1249|34.64,-1.33
Darwen|30|53.70,-2.46
Jagna|333|9.65,124.37
Sik|552|5.83,100.75
Al Abyār|1717|32.19,20.60
Zhoujia|1|30.42,107.54
Pinhão|156|-25.70,-51.66
Wundwin|270|21.09,96.03
Iława|1267|53.60,19.57
Lola|1066|7.80,-8.53
Bahārak|2171|37.00,70.91
Edappāl|369|10.78,76.01
Aïn Bessem|1866|36.29,3.67
Lewiston|1039|46.42,-117.02
Tewulike|75|42.26,86.86
Manuguru|42|17.93,80.83
Heba|72|33.94,105.22
Yongxing|1|28.99,106.18
Soro|267|21.28,86.69
Coronel Suárez|514|-37.46,-61.93
Panguipulli|1422|-39.64,-72.33
Nagato|961|34.38,131.20
In Salah|2360|27.20,2.48
Rio Branco do Sul|156|-25.19,-49.31
Agrigento|471|37.31,13.58
Königs Wusterhausen|1212|52.30,13.63
Penalva|343|-3.29,-45.17
Shimada|420|32.76,130.79
Ulliyeri|369|11.45,75.77
Yubileyny|1027|55.93,37.83
Haojiaqiao|40|38.02,106.28
Stuhr|580|53.03,8.75
Karengera|1256|-2.52,29.03
Saoner|13|21.39,78.92
Vinces|1116|-1.56,-79.75
Aguilares|547|-27.43,-65.61
Muttayyāpuram|64|8.75,78.13
Bugarama|1369|-2.87,30.53
Örnsköldsvik|1987|63.29,18.72
Mateur|1404|37.04,9.67
Yanai|961|33.97,132.12
Wisbech|30|52.67,0.16
Manwath|13|19.30,76.50
Somma Vesuviana|349|40.87,14.44
North Ridgeville|346|41.39,-82.02
Petersburg|644|37.23,-77.40
Jeffreys Bay|305|-34.05,24.92
Ṣafādasht|41|35.69,50.85
Dhandhuka|45|22.38,71.99
Jūjūvādi|64|12.77,77.79
Boryslav|325|49.29,23.43
Mazeikiai|2361|56.32,22.33
Rethymno|1410|35.37,24.48
Nueva Italia de Ruiz|416|19.02,-102.09
Hatta|148|24.13,79.60
Santa Rosa Beach|322|30.40,-86.23
Cendajuru|2362|-3.29,30.60
Correntina|111|-13.34,-44.64
Caucete|1438|-31.65,-68.28
Howick|87|-29.48,30.23
Desnogorsk|822|54.15,33.28
Victoria|1034|-38.23,-72.33
Shaodian|28|34.13,118.43
Jagdīspur|183|25.47,84.42
Ngudu|296|-2.97,33.33
Richmond|87|-29.87,30.27
Careiro|135|-3.77,-60.37
Almora|571|29.60,79.66
Thuraiyur|64|11.15,78.60
Ken Caryl|425|39.58,-105.11
Bor|1671|37.89,34.56
Randallstown|517|39.37,-76.80
Nouna|1921|12.73,-3.86
Westlake|346|41.46,-81.92
Granadero Baigorria|337|-32.86,-60.72
Awoshi|155|5.58,-0.28
Danderyd|210|59.40,18.02
Cambrils|182|41.07,1.06
Mixia|75|38.45,77.25
Villa de San Antonio|1459|14.33,-87.61
Caicedonia|123|4.33,-75.83
Santana do Araguaia|215|-9.34,-50.35
Al-'Ula|247|26.61,37.92
Thívai|1965|38.33,23.32
Nova Russas|122|-4.71,-40.56
Xiasi|2|32.29,105.51
Lampertheim|469|49.60,8.47
Ōharu|129|35.17,136.82
Kazincbarcika|1327|48.25,20.63
Kudat|593|6.89,116.82
Farrokh Shahr|1450|32.27,50.98
Bangor|1883|44.80,-68.77
Clermont|322|28.55,-81.77
Lukhovitsy|1027|54.98,39.04
Saknepalli|42|18.93,79.46
Châtillon|141|48.80,2.29
Gligbeuadji|729|5.20,-6.70
Rayleigh|30|51.59,0.60
Jaten|179|-7.58,110.90
Anta|94|25.15,76.30
Lakota|927|5.85,-5.68
Zapotlanejo|219|20.62,-103.07
Pires do Rio|208|-17.30,-48.28
Udomlya|684|57.88,35.01
Chocope|304|-7.79,-79.22
Sun Prairie|534|43.18,-89.21
Slobodskoy|588|58.73,50.17
Mawu|1|29.59,107.31
Gajendragarh|33|15.74,75.97
Gödöllő|1836|47.60,19.36
Georgetown|490|38.21,-84.56
Saybag|75|37.15,79.66
Jayrūd|1558|33.81,36.74
Drozhzhino|1027|55.52,37.59
Xóm Mỹ Xuân|8|10.62,107.07
Nuevo Imperial|1214|-13.08,-76.32
Imperial|1214|-13.06,-76.35
Futian|1|31.22,109.71
Biberach an der Riß|497|48.09,9.79
Otavalo|1091|0.23,-78.26
Narsinghgarh|148|23.71,77.09
Kalyandurg|177|14.55,77.11
Fairbanks|895|64.84,-147.72
Aki-takata|274|34.67,132.68
Dagzê|365|29.67,91.35
De Aar|1380|-30.65,24.01
Comalapa|1636|14.74,-90.89
Guimba|607|15.66,120.77
Wenquan|85|47.18,119.95
College Park|517|38.98,-76.94
Nurota|1371|40.56,65.69
Chittūr|369|10.70,76.75
Vienne|572|45.53,4.87
Madhapar|45|23.24,69.70
Rongjiang|48|26.55,101.25
Schiltigheim|930|48.61,7.75
Boyolangu|95|-8.12,111.89
Komárno|1708|48.12,18.32
Macia|1329|-25.03,33.10
Springville|1107|40.17,-111.61
Chhabra|94|24.66,76.84
El Triunfo|109|-1.93,-79.97
Chalchuapa|1240|13.99,-89.68
Banī Suwayf al Jadīdah|1131|29.03,31.11
Actopan|981|20.27,-98.94
Natick|466|42.28,-71.35
Bogdanovich|216|56.78,62.05
Gyula|1959|46.65,21.28
Maşyāf|631|35.07,36.34
Itapicuru|111|-11.32,-38.23
Zarqān|260|29.77,52.72
Trindade|187|-7.76,-40.27
Manamadurai|64|9.67,78.47
Chestermere|245|51.03,-113.82
São Gabriel da Palha|574|-19.02,-40.54
Massillon|346|40.80,-81.52
Guanhães|110|-18.77,-42.93
Tawaramoto|755|34.55,135.79
Walla Walla|399|46.06,-118.34
Weil am Rhein|497|47.59,7.62
São Bento|383|-6.28,-37.75
Huzhai|28|34.67,117.01
Ruma|1108|45.01,19.82
Landskrona|761|55.87,12.83
Florence|490|39.00,-84.63
Kawasan Penempatan Ulu Sungai Benut|367|1.75,103.28
Kawasan Penempatan Ulu Benut Tiga|367|1.75,103.28
Kawasan Penempatan Ulu Benut Lima|367|1.74,103.32
Macuspana|775|17.76,-92.60
Meschede|317|51.35,8.28
Lucera|854|41.51,15.34
Fonseca|1201|10.89,-72.85
Puerto de la Cruz|739|28.42,-16.55
Demnate|1114|31.73,-7.01
Paraipaba|122|-3.44,-39.15
Shaqra|74|25.24,45.25
Pyawbwe|270|20.59,96.05
Dajin|1|31.51,108.45
Andover|697|45.23,-93.29
Câmara de Lobos|1588|32.65,-16.98
Yamashita|817|33.57,133.70
Hopkinsville|490|36.87,-87.49
Komagane|751|35.72,137.94
Cochrane|245|51.18,-114.47
Whitstable|30|51.36,1.03
Rheinberg|317|51.55,6.60
Nazaré da Mata|187|-7.74,-35.23
Namegata|946|36.01,140.50
Estrela|217|-29.50,-51.97
Ts’khinvali|2201|42.23,43.97
San Narciso|607|15.01,120.08
Paris 03 Temple|141|48.86,2.36
Mascalucia|471|37.57,15.05
Ibaté|14|-21.95,-48.00
Gandu|111|-13.74,-39.49
Curtea de Argeş|1386|45.13,24.67
Ja Ela|473|7.07,79.89
Kumru|1055|40.87,37.26
Zaqatala|2363|41.63,46.64
Tiruchchendur|64|8.50,78.12
Ḩarir|193|36.55,44.35
Wernigerode|1021|51.84,10.78
Tirat Karmel|908|32.76,34.97
Colonia del Sacramento|2364|-34.46,-57.84
Ahwiaa|118|6.76,-1.59
Ma‘arratmişrīn|1453|36.01,36.67
Centro Familiar la Soledad|197|21.14,-101.75
Laramie|1904|41.31,-105.59
Greenville|1332|33.41,-91.06
Bisauli|102|28.31,78.94
Coxim|351|-18.51,-54.76
Werl|317|51.55,7.91
Kangayam|64|11.01,77.56
Hizume|892|39.55,141.17
Anfu|72|34.97,105.63
São Domingos do Capim|215|-1.67,-47.77
Laranjeiras do Sul|156|-25.41,-52.42
Mannanchōri|369|9.57,76.35
Kakching|926|24.50,93.98
Les Mureaux|141|48.99,1.91
Turaiyūr|64|11.15,78.60
Żywiec|901|49.69,19.19
La Ligua|811|-32.45,-71.23
Bijaynagar|94|25.93,74.65
Fajardo|2365|18.33,-65.65
Ferokh|369|11.18,75.84
Palotina|156|-24.28,-53.84
Bethel Park|198|40.33,-80.04
Kamogawa|327|35.10,140.10
Sint-Amandsberg|563|51.06,3.75
Kurtalan|1548|37.93,41.68
Akçakale|649|36.71,38.95
Bernburg|1021|51.79,11.74
Cookeville|441|36.16,-85.50
Randolph|466|42.16,-71.04
Favara|471|37.32,13.66
Oceanside|31|40.64,-73.64
Danville|113|40.12,-87.63
Campo Alegre|311|-9.78,-36.35
Ouro Fino|110|-22.28,-46.37
Dhāmnod|148|22.21,75.47
Barrinha|14|-21.19,-48.16
Helena|1531|46.59,-112.04
Jora Khurd|148|26.49,77.98
Quitilipi|891|-26.87,-60.22
Rumbek|2366|6.81,29.68
Bekwai|118|6.45,-1.58
Antsohimbondrona|1411|-13.08,48.85
Inta|1015|66.03,60.17
Shunzhou|48|26.62,100.55
Holstebro|909|56.36,8.62
Yeşilli|1347|37.34,40.82
Huilong|1|30.53,107.48
Shepparton|53|-36.38,145.40
Pāvugada|33|14.10,77.28
Limbiate|235|45.60,9.13
Fenhe|1|31.14,109.52
Aïn Smara|652|36.27,6.50
Eisenhüttenstadt|1212|52.15,14.65
Naranjal|109|-2.68,-79.62
Thenhippalam|369|11.13,75.88
Quţūr|515|30.97,30.96
San Pawl il-Baħar|2367|35.95,14.42
Macau|358|-5.12,-36.63
São Miguel Arcanjo|14|-23.88,-48.00
Puerto Iguazú|868|-25.60,-54.57
Nguigmi|2032|14.25,13.11
Huixtla|503|15.14,-92.47
Montgomery Village|517|39.18,-77.20
Binche|1160|50.41,4.16
Sant Joan Despí|182|41.37,2.06
Yamoto|298|38.43,141.21
Villaguay|1007|-31.87,-59.03
Chachapoyas|2368|-6.23,-77.87
Brasília de Minas|110|-16.21,-44.43
Halvad|45|23.02,71.18
Nyanza|1703|-2.35,29.75
Le Perreux-sur-Marne|141|48.85,2.50
Chindumbo|541|-11.95,14.47
Meerpet|42|17.32,78.53
Zamānia|102|25.42,83.56
Ciudad Fernández|428|21.94,-100.01
Manouba|1743|36.81,10.10
North Olmsted|346|41.42,-81.92
Casilda|337|-33.04,-61.16
Curanilahue|1078|-37.48,-73.34
Lower Earley|30|51.43,-0.92
Deeside|752|53.20,-3.04
Bhatkal|33|13.99,74.56
Malkapur|13|17.26,74.18
Kyzyl-Kyya|2328|40.26,72.13
Itampolo|1233|-24.68,43.95
Taman Pelangi|367|2.43,102.68
Midoun|1693|33.81,10.99
Danai|1673|26.36,96.72
Djidiouia|1488|35.93,0.83
Land O' Lakes|322|28.22,-82.46
Makhdumpur|183|25.07,84.97
Lommel|563|51.23,5.31
Jiangzhuang|28|34.49,117.40
Guyancourt|141|48.77,2.07
Falmouth|30|50.15,-5.07
Palaiseau|141|48.72,2.25
Yawatahama|583|33.46,132.43
Sibut|2369|5.72,19.07
Banigbé|2099|6.65,2.71
Barbacha|1244|36.57,4.97
Longju|1|30.61,108.64
Akatsi|1434|6.13,0.80
Castro-Urdiales|1248|43.38,-3.22
Medicilândia|215|-3.45,-52.89
Nkhotakota|294|-12.93,34.30
San Isidro|1311|-28.46,-65.72
Arfoud|1615|31.44,-4.23
Donskoy|609|53.97,38.33
Hajdúböszörmény|1151|47.67,21.52
Of|1022|40.94,40.26
Kimovsk|609|53.97,38.54
Shafi Pur Ranhola|18|28.66,77.04
Alto Alegre do Pindaré|343|-3.67,-45.85
Nísia Floresta|358|-6.09,-35.21
Guōlèmùdé|120|36.43,94.82
Vallentuna|210|59.53,18.08
Kampung Kerubong|520|2.30,102.25
Ivaiporã|156|-24.25,-51.68
Katobu|779|-4.83,122.73
IJmuiden|418|52.46,4.61
Nola|2370|3.52,16.05
Bougaa|998|36.33,5.09
Znamensk|560|48.58,45.73
Maḩallat Damanah|492|31.07,31.50
Tatau|707|2.88,112.85
Santo Antônio do Tauá|215|-1.15,-48.13
Xaxim|456|-26.96,-52.53
Saint-Dizier|930|48.64,4.95
Menen|563|50.80,3.12
’Aïn el Bell|960|34.34,3.22
İmamoğlu|168|37.27,35.66
Watertown|466|42.37,-71.18
Mamu Kanjan|11|30.83,72.80
Neuruppin|1212|52.93,12.80
Hīt|1079|33.64,42.83
Slagelse|2041|55.40,11.35
el hed|1244|36.65,4.77
Punta de Piedras|1104|10.90,-64.10
Néa Ionía|1360|39.38,22.93
Jāridih|238|23.77,85.94
Rasrā|102|25.86,83.85
Glastonbury|1357|41.71,-72.61
Amlapura|450|-8.45,115.62
Amlapura city|450|-8.45,115.61
Oudenaarde|563|50.85,3.61
Creil|1029|49.26,2.48
Tanchang Chengguanzhen|72|34.04,104.39
Fenggao|1|29.43,105.68
Saḩar|1858|15.32,44.31
Palmeiras de Goiás|208|-16.80,-49.93
Borj Cedria|1500|36.70,10.39
Sādpalli|42|17.21,80.84
Baliwan|72|34.85,105.37
Sattur|64|9.36,77.92
Sharqpur Sharif|11|31.46,74.10
Westmont|79|33.94,-118.30
Maur|191|30.08,75.25
Privolzhskiy|374|51.41,46.05
Ayabe|222|35.30,135.25
Anbyŏn-ŭp|826|39.04,127.52
Hyde Park|466|42.26,-71.12
Maḩmūdābād|985|36.63,52.26
Chhota Gobindpur|238|22.75,86.26
Ansbach|213|49.30,10.59
Remchi|1249|35.06,-1.43
Emmerich|317|51.84,6.25
Pekan|548|3.48,103.40
Thamesmead|30|51.50,0.12
Sāsvad|13|18.34,74.03
Galapagar|89|40.58,-4.00
Karłowice-Różanka|449|51.14,17.04
Alvalade|579|38.75,-9.14
Santa Rita|174|10.54,-71.51
Al Qanţarah|668|30.86,32.31
Bandar Nabawan|593|5.04,116.43
Cañete|1078|-37.80,-73.38
Garfield|914|40.88,-74.11
Dasheng|27|36.32,118.86
Taolin|27|35.80,119.53
Ulundi|87|-28.34,31.42
São Luís do Quitunde|311|-9.32,-35.56
Nieuw-Vennep|418|52.26,4.63
Hlukhiv|982|51.68,33.92
Shek Lei|819|22.37,114.14
Gorodets|257|56.65,43.47
El Sombrero|1270|9.39,-67.06
Caucagua|757|10.28,-66.38
Vandœuvre-lès-Nancy|930|48.66,6.17
Bhera|11|32.48,72.91
Aurora do Pará|215|-2.13,-47.56
Yanqi|75|42.06,86.57
Kreuztal|317|50.97,7.99
Milazzo|471|38.22,15.24
Kabacan|291|7.11,124.83
Bale Hawassa|1142|6.92,37.53
Hakonegasaki|23|35.77,139.35
Cabrobó|187|-8.51,-39.31
Vilavoorkkal|369|8.48,77.02
Santa Pola|382|38.19,-0.57
General José de San Martín|891|-26.54,-59.34
Descalvado|14|-21.90,-47.62
Viby|909|56.12,10.15
Kotma|148|23.20,81.98
Urambo|862|-5.07,32.05
Bandjoun|748|5.38,10.41
Al Qaryatayn|402|34.23,37.24
Laguna Hills|79|33.61,-117.71
Tienen|563|50.81,4.94
Santa Maria Capua Vetere|349|41.08,14.25
Momostenango|1593|15.04,-91.41
Isoka|1670|-10.16,32.63
Radolfzell|497|47.74,8.97
Dursh Khela|62|35.00,72.45
Villanueva|1271|5.28,-71.97
Kottaikuppam|64|11.96,79.84
Kiskunfélegyháza|1570|46.71,19.84
Katagami|863|39.88,140.00
Mariakani|1508|-3.86,39.47
Nakhabino|1027|55.85,37.18
Megarine|1373|33.19,6.09
Kavār|260|29.21,52.69
Fushimi|396|35.11,138.90
Jaguaruana|122|-4.83,-37.78
Leku|680|6.87,38.44
Allanridge|539|-27.75,26.64
Khaira|13|19.79,72.76
Puerto Wilches|518|7.35,-73.90
West Bend|534|43.43,-88.18
Tālīkota|33|16.47,76.31
Uekimachi-mōno|420|32.90,130.69
Amecameca|189|19.12,-98.77
Thonon-les-Bains|572|46.37,6.48
Castelvetrano|471|37.68,12.79
Nabīnagar|77|23.89,90.97
Oristano|1352|39.90,8.59
Fianga|1919|9.91,15.14
Willingboro|914|40.03,-74.87
Puzhal|64|13.16,80.20
Hayama|81|35.28,139.58
Placas|215|-3.87,-54.22
Kyauktaga|657|17.49,96.98
Chichester|30|50.84,-0.78
Barros Blancos|1856|-34.75,-56.00
Morrelgonj|214|22.46,89.86
Zhonghe|97|19.74,109.34
Ibaiti|156|-23.85,-50.19
Puerto Cumarebo|1010|11.49,-69.35
Turilândia|343|-2.22,-45.31
Angri|349|40.74,14.57
Sosnovoborsk|299|56.12,93.34
Cicero|31|43.18,-76.12
Zentsujichó|689|34.23,133.78
Nantan|222|35.11,135.49
Floresta|187|-8.60,-38.57
Papendrecht|364|51.83,4.69
San Carlos de Bolívar|514|-36.23,-61.12
Barnstaple|30|51.08,-4.06
Evergem|563|51.11,3.71
Salqīn|1453|36.14,36.45
Sīdī Bin Zīnah|1436|32.89,11.99
Youri Kourtéré|2218|13.33,2.25
Kudymkar|326|59.02,54.65
Bariri|14|-22.07,-48.74
Zégoua|783|10.49,-5.65
Mchinji|294|-13.80,32.88
Raiwind|11|31.25,74.22
San Lorenzo|573|-24.74,-65.49
Lloydminster|245|53.27,-110.02
Mundelein|113|42.26,-88.00
Kalpatta|369|11.61,76.08
Centereach|31|40.86,-73.10
Rass el Djebel|1404|37.22,10.13
Kop’ung|1126|40.60,125.95
Villanueva|392|15.31,-87.99
Béthune|1029|50.53,2.64
Cachoeira Paulista|14|-22.66,-45.01
Windsor|30|51.48,-0.60
Cananea|388|30.98,-110.30
Cururupu|343|-1.83,-44.87
Mozhaysk|1027|55.50,36.03
Obukhiv|1130|50.12,30.63
Takahashi|427|34.78,133.62
Juneau|895|58.30,-134.42
Hartbeestfontein-A|746|-25.44,27.51
Ambad|13|19.61,75.79
Lebohang|747|-26.38,28.92
Gành Hào|1067|9.03,105.42
Figuil|1751|9.76,13.96
Ponta de Pedras|215|-1.39,-48.87
Dade|1|31.21,108.34
Anlan|1|29.25,106.59
Mount Juliet|441|36.20,-86.52
Naugatuck|1357|41.49,-73.05
Sijua|238|23.78,86.33
Rāhatgarh|148|23.79,78.39
Zapala|1051|-38.90,-70.07
Vandavāsi|64|12.50,79.61
Tirumuruganpūndi|64|11.16,77.31
Kōshū|1196|35.72,138.77
Wudalike|75|38.36,77.13
Thanneermukkom|369|9.66,76.38
Hafnarfjörður|1514|64.07,-21.94
Vitorino Freire|343|-4.29,-45.25
San Luis|188|32.49,-114.78
San Carlos|1346|-36.42,-71.96
Pankshin|308|9.33,9.44
Sédhiou|2371|12.71,-15.56
Confresa|495|-10.64,-51.57
Barabinsk|192|55.35,78.36
Kita-Akita|863|40.20,140.39
Parūr|369|10.15,76.23
Welench’ītī|638|8.67,39.43
Prestwich|30|53.53,-2.28
Sapezal|495|-13.54,-58.82
Jiuxian|1|29.86,106.20
Bouarfa|556|32.53,-1.96
Frederico Westphalen|217|-27.36,-53.39
Gomoh|238|23.87,86.15
Lavras da Mangabeira|122|-6.75,-38.96
Aldaia|382|39.47,-0.46
Rahachow|591|53.09,30.05
Epsom|30|51.33,-0.27
Ceylanpınar|649|36.85,40.05
Crema|235|45.36,9.68
Samjiyŏn-ŭp|1188|41.80,128.32
Elūr|369|10.07,76.28
Stratford|103|43.37,-80.95
Michigan City|360|41.71,-86.90
Mandaguaçu|156|-23.35,-52.10
Airmadidi|634|1.43,124.98
Dania Beach|322|26.05,-80.14
Parambu|122|-6.21,-40.69
Savé|2190|8.03,2.49
Bandar|119|2.05,99.75
Kalisizo|185|-0.54,31.62
Jam|1278|27.83,52.33
Makiki / Lower Punchbowl / Tantalus|780|21.32,-157.83
San Javier|621|37.81,-0.84
San José|2130|10.95,-85.14
Bulanık|1742|39.09,42.27
Pindaré-Mirim|343|-3.61,-45.34
Alaminos|345|14.06,121.25
Marapong|940|-23.66,27.62
Lewiston Orchards|1039|46.38,-116.98
Chemmumiahpet|177|14.46,78.81
Oldenzaal|1333|52.31,6.93
Ajka|1993|47.10,17.56
Osterholz-Scharmbeck|580|53.23,8.79
Bale Robe|638|7.12,40.00
Bektemir|150|41.21,69.33
Mehdia daira de meghila|1231|35.43,1.76
Arroyomolinos|89|40.27,-3.92
Côte-Saint-Luc|173|45.47,-73.67
Guojia|1|31.30,108.48
Lexington|466|42.45,-71.22
Nova Mamoré|546|-10.40,-65.33
Gedera|947|31.81,34.78
Jalālpur|102|26.31,82.74
Kharagpur|183|25.12,86.56
Songo|834|-7.35,14.85
Navarre|322|30.40,-86.86
Holly Springs|347|35.65,-78.83
Maluso|252|6.54,121.88
Orosháza|1959|46.57,20.67
Christchurch|30|50.74,-1.78
Mangistau|1358|43.69,51.32
Río Bueno|1422|-40.33,-72.96
Sri Mādhopur|94|27.47,75.60
Novoyavorivs'k|325|49.93,23.57
Colomiers|582|43.61,1.33
Kutoarjo|179|-7.72,109.91
Maralal|2372|1.10,36.70
Diré|1728|16.26,-3.40
Lumding Railway Colony|334|25.75,93.17
Wenxian Chengguanzhen|72|32.95,104.68
Lohmar|317|50.84,7.21
Wenfeng|1|31.40,109.23
Bussum|418|52.27,5.16
Tandaltī|797|13.02,31.87
Rio das Pedras|14|-22.84,-47.61
Guarantã do Norte|495|-9.95,-54.91
Grand-Zattry|729|6.12,-6.54
Bagre|215|-1.90,-50.21
Mvomero|962|-6.25,38.67
Frankfort|539|-27.28,28.50
Grottaglie|854|40.54,17.44
Pilczyce-Kozanów-Popowice Północne|449|51.13,16.98
Souk et Tnine Jorf el Mellah|186|34.49,-5.51
Santa Eulària des Riu|658|38.98,1.53
Cheongsong gun|598|36.43,129.06
Kolenté|1184|10.29,-12.44
Huatusco|670|19.15,-96.97
Ahmedgarh|191|30.68,75.83
Stanley|30|54.87,-1.70
Al Burayqah|1431|30.41,19.57
Chītāpur|33|17.12,77.08
Eyvān|1389|33.83,46.31
San José Guadalupe Otzacatipan|189|19.34,-99.59
Yby Yaú|2116|-22.97,-56.54
Shawnee|446|35.33,-96.93
Savonlinna|2065|61.87,28.88
Jhanjhārpur|183|26.26,86.28
Láng Thượng|34|21.02,105.80
Cô Tô|633|10.35,105.02
Bāqa el Gharbīya|908|32.42,35.04
Bandeirantes|156|-23.11,-50.37
Jinan-gun|479|35.79,127.43
Bahau|750|2.81,102.40
Galesburg|113|40.95,-90.37
Osvaldo Cruz|14|-21.80,-50.88
Banī Suhaylā|700|31.34,34.32
Mehdya|186|34.26,-6.67
Sarahs|1875|36.52,61.21
Sakai-nakajima|749|36.27,139.25
General Salipada K. Pendatun|252|6.83,124.72
Carballo|887|43.21,-8.69
Tracuateua|215|-1.08,-46.90
Siliana|2373|36.08,9.37
Ţafas|1630|32.74,36.07
Bowling Green|346|41.37,-83.65
Ancien-Prozi|682|7.67,-6.97
Georgsmarienhütte|580|52.20,8.04
Nāspur|42|18.85,79.46
Kaminokawa|577|36.43,139.92
Carangola|110|-20.73,-42.03
Ar-Rawḍah|867|31.32,31.76
Dún Laoghaire|318|53.29,-6.14
Singānallūr|64|11.00,77.03
Unchagao|13|16.70,74.27
Guararema|14|-23.41,-46.03
Nogent-sur-Marne|141|48.84,2.48
Karangampel|114|-6.46,108.45
Esperança|383|-7.03,-35.86
Bagru|94|26.81,75.55
Athis-Mons|141|48.71,2.39
Nemuro|154|43.32,145.57
Des Moines|399|47.40,-122.32
Krabi|2374|8.07,98.91
Güstrow|1170|53.80,12.17
Chūō|1196|35.59,138.50
Ołbin|449|51.12,17.05
Bama|1921|12.04,-4.40
Sasaguri|194|33.62,130.55
Cheriyamundam|369|10.95,75.96
Allapuram|64|12.90,79.13
Bittou|1640|11.26,-0.31
Arcos de la Frontera|444|36.75,-5.81
Villa Regina|1647|-39.10,-67.08
Barra do Choça|111|-14.88,-40.58
Songbai|10|31.76,110.67
Pontypridd|752|51.60,-3.34
Al Maḩāwīl|640|32.66,44.41
Leioa|790|43.33,-2.99
Hirado|702|33.37,129.55
Wheat Ridge|425|39.77,-105.08
Kuala Belait|2375|4.58,114.23
Cloppenburg|580|52.85,8.05
Bembèrèkè|983|10.23,2.66
Saint-Georges|173|46.11,-70.67
Zhakou|47|21.71,109.48
Rāmāpuram|177|13.10,79.18
Orillia|103|44.61,-79.42
Kawambwa|1262|-9.79,29.08
Thornton-Cleveleys|30|53.87,-3.02
Chilapa de Álvarez|462|17.59,-99.18
Rosera|183|25.75,86.03
Ban Khlong Bang Sao Thong|733|13.64,100.83
Koungheul|1990|13.98,-14.80
Valdepeñas|1252|38.76,-3.38
Podili|177|15.61,79.61
Barberà del Vallès|182|41.52,2.12
Ortaköy|828|38.74,34.04
Ganderkesee|580|53.04,8.55
Aberdare|752|51.71,-3.45
Shrīgonda|13|18.62,74.70
Atar|2376|20.52,-13.05
Pavlovskaya|357|46.14,39.79
Viry-Châtillon|141|48.67,2.39
Travnik|437|44.23,17.67
Kičevo|2377|41.51,20.96
Kalliyasshēri|369|11.98,75.36
Houilles|141|48.92,2.19
Zhong’ao|1|29.77,105.67
Merzig|1217|49.44,6.64
Šibenik|2378|43.73,15.89
Cabadbaran|860|9.12,125.54
Yengisar|75|38.93,76.17
Daocheng|28|29.04,100.30
Yaring|2179|6.87,101.37
Florence|188|33.03,-111.39
Tigre|514|-34.43,-58.58
Omaezaki|396|34.60,138.22
’Aïn Benian|126|36.80,2.92
Songo|771|-15.60,32.76
Shambu|638|9.57,37.10
Īteya|638|8.13,39.23
Soissons|1029|49.38,3.32
Likino-Dulevo|1027|55.71,38.95
Kula|1023|38.55,28.65
Kannānendal|64|9.96,78.14
Pāndharkawada|13|20.02,78.55
Mankāchar|1374|25.53,89.86
Bedworth|30|52.48,-1.47
Katirur|369|11.78,75.53
Dyurtyuli|293|55.49,54.86
Bugarama|1256|-2.69,29.01
Deggendorf|213|48.84,12.96
Liverpool|51|-33.92,150.93
Kuçovë|1934|40.80,19.92
Erandol|13|20.92,75.33
Valkenswaard|1038|51.35,5.46
Verbania|372|45.92,8.55
Freha|1590|36.75,4.32
Adirampattinam|64|10.34,79.38
Victoria-Fraserview|459|49.22,-123.07
Kuala Kurau|410|5.02,100.43
Flores da Cunha|217|-29.03,-51.18
Caerphilly|752|51.57,-3.22
Kūrāli|191|30.83,76.58
Dreux|1383|48.74,1.37
Gurnee|113|42.37,-87.90
Foya Kamara|2379|8.36,-10.21
Pagaluñgan|252|7.14,124.38
Burgdorf|580|52.45,10.01
San Giuliano Milanese|235|45.39,9.29
Pompéu|110|-19.22,-44.94
Termoli|2100|42.00,14.99
Guararapes|14|-21.26,-50.64
Rostov Veliky|499|57.19,39.41
Myrtle Beach|1379|33.69,-78.89
Jagdīshpur|102|26.75,80.55
Nagai|1006|38.10,140.03
Ponneri|64|13.34,80.19
Na Klang|2325|17.31,102.19
Kanzakimachi-kanzaki|1048|33.31,130.37
Heusden|563|51.04,5.28
Tsuru|1196|35.55,138.91
Taman Seremban Jaya|750|2.68,101.97
Shamsābād|102|27.02,78.12
Malakanagiri|267|18.36,81.89
Yurigaoka|194|33.85,130.63
São José do Egito|187|-7.48,-37.27
Písek|1657|49.31,14.15
Mimarsinan|6|41.01,28.56
Caluquembe|505|-13.87,14.43
Dayē|638|9.88,38.27
Ruislip|30|51.57,-0.42
Wobulenzi|185|0.73,32.51
Deolali|13|19.47,74.62
Bubanza|1969|-3.08,29.39
Chapadão do Sul|351|-18.79,-52.62
Lucban|345|14.11,121.56
Parkersburg|2106|39.27,-81.56
Iguape|14|-24.71,-47.56
Mangrūl Pīr|13|20.31,77.34
Aungban|1200|20.66,96.63
Yushan|1|29.53,108.43
Port Alfred|305|-33.59,26.88
Tianfu|1|29.87,106.50
Terracina|130|41.29,13.24
Hellín|1252|38.51,-1.70
Miami Lakes|322|25.91,-80.31
Şān al Ḩajar al Qiblīyah|667|30.97,31.87
Saratoga|79|37.26,-122.02
Khairpur Tamewah|11|29.58,72.24
Narsampet|42|17.93,79.89
East Lake|322|28.11,-82.69
Pingkai|1|28.43,109.00
Shuangtang|28|34.37,118.47
Fandriana|2185|-20.23,47.38
Wevelgem|563|50.80,3.17
Famaillá|547|-27.05,-65.40
Berasia|148|23.63,77.43
Rutherglen|489|55.83,-4.21
Nasarawa|1463|8.54,7.71
Kafr Shukr|954|30.55,31.24
Banning|79|33.93,-116.88
Motala|1277|58.54,15.04
Goleta|79|34.44,-119.83
Wanghong|40|38.21,106.22
Bādāmi|33|15.91,75.68
Lakeside|322|30.13,-81.77
Yaese|852|26.13,127.74
Long Branch|914|40.30,-73.99
Hirakawa|882|40.59,140.57
Goré|1843|8.65,16.52
Tsugaru|882|40.80,140.40
Magba|748|5.95,11.22
Bayanhongor|2380|46.19,100.72
Ladybrand|539|-29.19,27.46
Shaping|1|30.47,107.44
Pasān|315|22.84,82.20
Minase|107|34.88,135.67
Kesabpur|214|22.91,89.22
Emmen|1750|47.08,8.27
Pāmban|64|9.28,79.21
Ḩadīthah|1079|34.14,42.38
Banda|148|24.04,78.96
Kondagaon|315|19.59,81.66
Kalakkādu|64|8.51,77.55
Mamporal|757|10.37,-66.13
Deal|30|51.22,1.40
Baalbek|2087|34.01,36.22
Arendal|1530|58.46,8.77
Toretsk|354|48.39,37.85
Fair Oaks|79|38.64,-121.27
Charenton-le-Pont|141|48.82,2.41
Nahiyat Ghammas|843|31.74,44.62
Dzodze|1434|6.24,1.00
Chanika|725|-5.42,38.02
Kusŏng-si|900|39.98,125.25
Puthuppariyāram|369|10.81,76.63
Northeim|580|51.71,10.00
Kachia|164|9.87,7.95
Wayne|198|40.04,-75.39
Aïn Taoujdat|279|33.94,-5.21
Sidi Moussa|126|36.61,3.09
Posorja|109|-2.71,-80.25
Lake Stevens|399|48.02,-122.06
Vilāngudi|64|9.95,78.09
Gumdag|1666|39.20,54.59
Senigallia|1688|43.72,13.21
Villeneuve-Saint-Georges|141|48.73,2.45
Champotón|1093|19.34,-90.72
Dover|1566|43.20,-70.87
Yugorsk|877|61.31,63.33
Radnor|198|40.05,-75.36
Massafra|854|40.59,17.12
Ganning|1|30.67,108.28
Rūdarpur|102|26.44,83.61
Miguel Alemán (La Doce)|388|28.84,-111.48
Gerik|410|5.42,101.13
Pinerolo|372|44.89,7.33
Holladay|1107|40.67,-111.82
Nsoatre|1644|7.40,-2.47
Mompós|344|9.24,-74.43
Ruy Barbosa|111|-12.28,-40.49
Sholinghur|64|13.12,79.42
Jubayt|603|18.95,36.83
Mānāvadar|45|21.50,70.14
Careiro da Várzea|135|-3.20,-59.83
Macerata|1688|43.30,13.45
Kharan|201|28.58,65.42
Cholargós|457|38.00,23.80
Raposa|343|-2.42,-44.10
Kostopil|1024|50.88,26.45
Baie-Mahault|2040|16.27,-61.59
Herriman|1107|40.51,-112.03
Élancourt|141|48.78,1.96
Koulamoutou|2381|-1.14,12.46
Mpophomeni|87|-29.57,30.19
Purāini|183|25.14,86.98
Deūlgaon Rāja|13|20.02,76.04
Jinhu|2264|24.44,118.42
South Kingstown|1195|41.45,-71.52
Tillabéri|2218|14.21,1.45
San Andrés del Rabanedo|876|42.61,-5.62
Pingtan|1|29.85,105.88
Saint Neots|30|52.22,-0.27
Werne|317|51.66,7.63
Geraardsbergen|563|50.77,3.88
Tabuleiro do Norte|122|-5.25,-38.13
Dharmadam|369|11.78,75.46
Buriti|343|-3.94,-42.92
Estero|322|26.44,-81.81
Madurāntakam|64|12.51,79.88
Cambuslang|489|55.81,-4.16
Escuinapa de Hidalgo|389|22.83,-105.78
Ithaca|31|42.44,-76.50
Alençon|1210|48.43,0.09
North Tonawanda|31|43.04,-78.86
Kalomo|1235|-17.03,26.48
Ţūd|679|25.58,32.53
Barão de Cocais|110|-19.95,-43.49
Reino de Antula|656|11.90,-15.58
Dorohoi|1686|47.95,26.40
Āsbe Teferī|638|9.09,40.87
Kizhuvalam-Koonthalloor|369|8.66,76.81
Brooklyn Center|697|45.08,-93.33
San Luis de Sincé|924|9.24,-75.15
Conegliano|978|45.89,12.30
San Benito|2382|16.92,-89.92
Dharamsala|1250|32.22,76.32
Pikesville|517|39.37,-76.72
Nungwi|2383|-5.73,39.30
Hoyerswerda|530|51.44,14.24
New Iberia|760|30.00,-91.82
Alamogordo|532|32.90,-105.96
Panarukan|95|-7.70,113.92
Karasu|902|41.10,30.70
Vrilissia|457|38.03,23.83
Quedas do Iguaçu|156|-25.45,-52.90
Chak Five Hundred Seventy-five|11|31.55,73.83
Orangeville|103|43.92,-80.10
Parkville|517|39.38,-76.54
Sorochinsk|531|52.43,53.15
Bad Hersfeld|469|50.87,9.71
Wattala|473|6.99,79.89
Augusta|471|37.24,15.22
Petrich|1872|41.40,23.21
Pedana|177|16.26,81.14
Statesboro|584|32.45,-81.78
Ipubi|187|-7.65,-40.15
Ḥawṭah Banī Tamīm|74|23.50,46.88
Dahmani|2038|35.94,8.83
Além Paraíba|110|-21.89,-42.70
Juatuba|110|-19.95,-44.34
Şūrān|631|35.29,36.75
Aglipay|1274|16.49,121.64
Făgăraș|993|45.85,24.97
Fort Erie|103|42.90,-78.93
Shagang|47|21.67,109.03
Dois Irmãos|217|-29.58,-51.09
Morgantown|2106|39.63,-79.96
Xiagezhuang|27|36.69,120.43
Tamesna|186|33.82,-6.92
Los Gatos|79|37.23,-121.97
Kaij|13|18.71,76.07
Kallamchavadi|64|12.95,80.13
Dēra|638|8.40,38.85
Yany Kapu|808|45.96,33.79
Meppel|1865|52.70,6.19
Lokbatan|128|40.33,49.73
Lahat|410|4.54,101.04
Smolyan|2384|41.57,24.71
Zarhalol|1112|37.46,68.17
Alcázar de San Juan|1252|39.39,-3.21
Catolé do Rocha|383|-6.34,-37.75
Afonso Cláudio|574|-20.07,-41.12
Izu|396|34.97,138.95
Matthews|347|35.12,-80.72
Mednogorsk|531|51.41,57.59
Baixo Guandu|574|-19.52,-41.02
Harpenden|30|51.82,-0.36
Tongjing|1|29.86,106.84
Campo Alegre de Lourdes|111|-9.52,-43.01
Un|45|23.89,71.77
Los Altos|79|37.39,-122.11
Longsheng|1|29.08,106.82
Coria del Río|444|37.29,-6.05
Vadanappally|369|10.47,76.08
Chajarí|1007|-30.75,-57.98
Clearfield|1107|41.11,-112.03
Vushtrri|1580|42.82,20.97
Mercedes|793|-29.18,-58.08
Mont Kiara|223|3.17,101.65
Franklin|466|42.08,-71.40
Burgess Hill|30|50.96,-0.13
Irimbiliyam|369|10.86,76.09
Mūdbidri|33|13.07,75.00
Xingyi|1|29.96,107.82
Al-Fāw|758|14.11,34.09
Pallappatti|64|10.72,77.88
Salt|182|41.97,2.79
Owings Mills|517|39.42,-76.78
Nok Kundi|201|28.83,62.75
Sotteville-lès-Rouen|1210|49.41,1.09
Sabirabad|2385|40.01,48.48
Caarapó|351|-22.63,-54.82
L’Arbaa Naït Irathen|1590|36.63,4.20
São José da Tapera|311|-9.56,-37.38
Aiken|1379|33.56,-81.72
Guder|638|8.97,37.76
Nowshera Cantonment|62|34.00,72.00
Cheranellūr|369|10.05,76.29
Diéma|1180|14.54,-9.19
Banamba|1439|13.55,-7.45
Plainfield|360|39.70,-86.40
Mohyliv-Podilskyy|807|48.44,27.80
Beverley|30|53.85,-0.42
Tantoyuca|670|21.35,-98.23
Niimi|427|34.98,133.47
Cosamaloapan|670|18.37,-95.80
Ballwin|616|38.60,-90.55
Manchester|1357|41.78,-72.52
Aïn Kercha|1536|35.92,6.70
Topki|537|55.28,85.61
Caetés|187|-8.77,-36.62
Puruándiro|416|20.09,-101.52
Algonquin|113|42.17,-88.29
Bel Air North|517|39.55,-76.37
Kirzhach|770|56.15,38.86
Playas|109|-2.63,-80.39
Newington|1357|41.70,-72.72
Spalding|30|52.79,-0.15
Levice|1708|48.22,18.61
Synelnykove|329|48.32,35.53
Anwen|1|28.68,106.76
Ichikikushikino|511|31.73,130.29
Mahārāganj|102|27.14,83.56
Masaki-chō|583|33.79,132.71
Westfield|914|40.66,-74.35
Santa Paula|79|34.35,-119.06
Dulce Nombre de Culmí|1393|15.10,-85.53
Xingang|35|23.56,120.35
Zug|2386|47.17,8.52
Bula Atumba|468|-8.67,14.80
Suzak|1489|40.90,72.90
Fallbrook|79|33.38,-117.25
Eldersburg|517|39.40,-76.95
Orange|362|44.14,4.81
San Pedro de Urabá|147|8.28,-76.38
Mairo Inya|1950|0.03,36.41
Oadar Temsia|436|30.37,-9.41
Karamürsel|915|40.69,29.62
Şaḩnāyā|1558|33.43,36.23
Sherwood|1148|34.82,-92.22
Guamo|562|4.03,-74.97
Sandaoling Lutiankuang Wuqi Nongchang|75|43.01,92.88
Nyachera|1090|-0.90,30.42
Manises|382|39.49,-0.46
Ban Aranyik|1933|16.83,100.28
Takehara|274|34.34,132.92
Oued Sly|1234|36.10,1.20
Fārsān|1450|32.26,50.56
Nāgāvaram|42|17.49,78.60
Insēno|1199|8.07,38.47
Khorugh|2387|37.49,71.55
Stratford-upon-Avon|30|52.19,-1.71
Paraiso|620|10.88,123.36
Lawrenceville|584|33.96,-83.99
Murzuk|2388|25.92,13.92
Lupeni|1861|45.36,23.24
Effiduase|118|6.85,-1.40
Springfield|644|38.79,-77.19
Mizque|377|-17.94,-65.34
Pau dos Ferros|358|-6.11,-38.20
Amīr Kolā|985|36.60,52.67
Sam Sen Nai|58|13.78,100.55
Tarakeswar|65|22.89,88.01
Huatabampo|388|26.83,-109.64
Kaysville|1107|41.04,-111.94
Rongai|526|-0.17,35.86
Santa Bárbara|110|-19.96,-43.42
Łuków|809|51.93,22.38
Granger|360|41.75,-86.11
Chemor|410|4.72,101.12
Starominskaya|357|46.53,39.05
Burlingame|79|37.58,-122.37
Yujia|1|30.81,107.95
Post Falls|1039|47.72,-116.95
Humenné|1738|48.94,21.92
Liberty|616|39.25,-94.42
Sint-Pieters-Leeuw|563|50.78,4.24
Robbah|1207|33.28,6.91
Siraspur|18|28.76,77.13
Kundapura|33|13.63,74.69
Espinosa|110|-14.93,-42.82
Forchheim|213|49.72,11.06
West Roxbury|466|42.28,-71.15
Uran|13|18.88,72.94
Illéla|1309|14.46,5.24
Luís Correia|363|-2.88,-41.67
Ipixuna|135|-7.05,-71.69
Bandar-e Lengeh|777|26.56,54.88
Kwinana|124|-32.23,115.78
Chichaoua|323|31.54,-8.76
Mehar|17|27.18,67.82
Honghu|1|30.00,106.95
Pontal do Paraná|156|-25.67,-48.51
Yanwo|1|30.33,106.07
Kasba|183|25.86,87.54
Borzya|785|50.39,116.53
Carlos Barbosa|217|-29.30,-51.50
Bonoufla|682|7.13,-6.47
Nanyō|1006|38.04,140.11
Schönebeck|1021|52.02,11.73
Kemalpaşa|100|38.43,27.42
Oer-Erkenschwick|317|51.64,7.26
Andernach|1080|50.43,7.40
Pililla|345|14.49,121.31
San Pablo|79|37.96,-122.35
Karjan|45|22.05,73.12
Śrem|559|52.09,17.02
Abomsa|627|9.98,39.98
Mambali|862|-4.55,32.68
Arrecifes|514|-34.06,-60.10
Muvattupuzha|369|9.98,76.57
Nerópolis|208|-16.41,-49.22
Manāwar|148|22.24,75.09
Savage|697|44.78,-93.34
Tagoloan|419|8.54,124.75
Myoko|393|37.03,138.26
Görele|1474|41.03,39.00
Mporokoso|1229|-9.37,30.13
New Tafo|118|6.72,-1.61
Saladillo|514|-35.64,-59.78
Buwenge|1563|0.65,33.17
Dolores|514|-36.32,-57.68
Poughkeepsie|31|41.70,-73.92
Glória do Goitá|187|-8.00,-35.29
Pihānī|102|27.62,80.20
Ujiie|577|36.68,139.97
Mosonmagyaróvár|1446|47.87,17.27
Madukkarai|64|10.91,76.96
Amlai|148|23.20,81.58
Binnish|1453|35.96,36.71
Texarkana|1148|33.44,-94.04
Iki|702|33.78,129.72
Villenave-d'Ornon|963|44.78,-0.57
Mānsa|45|23.43,72.66
Dhāruhera|232|28.21,76.80
Ishigami|243|36.25,139.15
Sarkhej|45|22.98,72.50
Karlovo|825|42.63,24.80
Beykonak|240|36.33,30.30
Banmankhi Bazar|183|25.89,87.19
Kaeng Khoi|1873|14.59,101.00
Rehli|148|23.64,79.06
Voluntari|2389|44.49,26.17
Sidareja|179|-7.48,108.79
Yegyi|1729|8.23,-0.65
Télimélé|1184|10.90,-13.03
North Royalton|346|41.31,-81.72
To‘rqao‘rg‘on|430|41.00,71.51
Mengla|48|21.46,101.56
Tönisvorst|317|51.32,6.49
Bad Nauheim|469|50.36,8.74
Pontoise|141|49.05,2.10
Chimichagua|601|9.26,-73.81
Khairpur Nathan Shah|17|27.09,67.73
Chicago Heights|113|41.51,-87.64
Jāsim|1630|32.99,36.06
Mampikony|2219|-16.09,47.65
Bakri|367|2.04,102.65
Tahla|279|34.05,-4.42
Apóstoles|868|-27.91,-55.75
Nsanje|353|-16.92,35.26
Bretten|497|49.04,8.71
Tlajomulco de Zúñiga|219|20.47,-103.45
Bouinan|818|36.53,2.99
Lumbang|345|14.30,121.46
Inami|209|34.75,134.91
Bardejov|1738|49.29,21.27
Camargo|1248|43.41,-3.88
Lebanon|441|36.21,-86.29
Winsford|30|53.19,-2.52
Villazón|1387|-22.09,-65.59
Villiers-sur-Marne|141|48.83,2.55
Asprópyrgos|457|38.06,23.59
Hufeng|1|29.72,106.11
Puente-Genil|444|37.39,-4.77
Ribáuè|404|-14.94,38.32
Walnut|79|34.02,-117.87
Motomiya|769|37.51,140.40
Schwelm|317|51.29,7.29
Kade|1339|6.09,-0.84
Shibushi|511|31.48,131.10
Şidfā|564|26.97,31.38
Dalung|450|-8.63,115.17
Tāramangalam|64|11.69,77.97
Culleredo|887|43.29,-8.39
Waltrop|317|51.62,7.40
Bhāndāria|1152|22.49,90.06
Konéfla|682|6.65,-5.61
Serenje|899|-13.23,30.24
Bogoroditsk|609|53.77,38.12
Kessel-Lo|563|50.89,4.74
Blauwput|563|50.89,4.72
Amla|148|21.92,78.13
Okotoks|245|50.73,-113.98
Pakisaji|95|-8.07,112.60
Tirukkoyilur|64|11.97,79.20
Kuah|552|6.33,99.84
Parramatta|51|-33.82,151.00
Musiri|64|10.95,78.44
Lewe|341|19.64,96.11
Hīrākud|267|21.53,83.87
Narimasu|23|35.78,139.63
Madison Heights|475|42.49,-83.11
DeLand|322|29.03,-81.30
Balabanovo|802|55.18,36.66
Al Ḩawātah|758|13.42,34.63
Cedar City|1107|37.68,-113.06
Selogiri|179|-7.78,110.87
Mugala|75|36.85,81.66
Parkland|322|26.31,-80.24
Kórinthos|2031|37.94,22.95
Khair|102|27.94,77.84
Berriane|1376|32.83,3.77
Rajauli|183|24.64,85.50
Kibiti|962|-7.72,38.94
Liptovský Mikuláš|1755|49.08,19.62
Pointe-Claire|173|45.45,-73.82
Cláudio|110|-20.44,-44.77
Kashima|1048|33.11,130.09
Bankass|1208|14.08,-3.52
Svishtov|1963|43.62,25.35
Yverdon-les-Bains|1401|46.78,6.64
Arrentela|1520|38.62,-9.10
Camberley|30|51.34,-0.74
Lewoleba|619|-8.37,123.42
Ōtake|274|34.21,132.22
Joaçaba|456|-27.18,-51.50
West Warwick|1195|41.70,-71.52
Taunusstein|469|50.15,8.15
Kifrī|1246|34.69,44.96
Teknāf|77|20.86,92.30
Kostomuksha|921|64.57,30.58
Năm Căn|1067|8.76,104.99
Shangpa|48|26.92,98.95
Kakkalapalle|177|14.64,77.57
Cherukavu|369|11.17,75.91
Buhi|1203|13.43,123.52
Tōmi|751|36.36,138.36
Cam Lộ|1281|16.81,106.99
Ahrensburg|995|53.68,10.24
Oyam|2141|-0.20,10.68
Seoni Mālwa|148|22.45,77.47
Muborak|923|39.26,65.15
Chahe|28|34.53,117.88
Ulaangom|2390|49.98,92.07
Yebao|72|34.94,105.65
Chatou|141|48.89,2.16
Postmasburg|1380|-28.33,23.07
Nhamatanda|442|-19.27,34.21
Vernier|1154|46.22,6.08
Mīnūdasht|1016|37.23,55.37
Togitsu|702|32.83,129.85
Akonolinga|248|3.77,12.25
Jamestown|31|42.10,-79.24
Meskiana|1536|35.63,7.67
Rosignano Marittimo|756|43.41,10.47
Karpinsk|216|59.77,60.01
New Bern|347|35.11,-77.04
Shatura|1027|55.57,39.53
Oddanchathiram|64|10.48,77.75
Nīlī|2391|33.72,66.13
Ózd|1327|48.22,20.30
Rietberg|317|51.81,8.43
Kédougou|2392|12.56,-12.18
Trâu Quỳ|34|21.02,105.94
Houthalen|563|51.03,5.37
Helchteren|563|51.06,5.38
Wishaw|489|55.77,-3.92
Goussainville|141|49.01,2.47
Ptolemaḯda|2276|40.51,21.68
Kerugoya|2064|-0.50,37.28
El Rosario|1459|14.58,-87.73
Whampoa Garden|690|22.31,114.19
Rochester|1566|43.30,-70.98
Velika Gorica|2393|45.71,16.08
Purral|810|9.96,-84.03
Tambo Grande|486|-4.93,-80.34
Taiping|48|24.66,97.85
Chalkidóna|850|40.73,22.60
Fatehpur Sīkri|102|27.09,77.66
Azhiyūr|369|11.69,75.56
Cleburne|131|32.35,-97.39
Divnogorsk|299|55.96,92.38
Bidur|410|4.12,101.28
Byādgi|33|14.67,75.49
Kavajë|691|41.19,19.56
Kuta|450|-8.72,115.17
Montijo|1520|38.71,-8.97
Xirivella|382|39.47,-0.43
Dibba Al-Fujairah|1513|25.59,56.26
Ghormach|2394|35.73,63.78
Nagqu|365|31.48,92.06
Fuyuan|22|48.36,134.30
Wittenberg|1021|51.87,12.65
Albertslund|285|55.66,12.36
Lardjem|1892|35.75,1.55
Rais Hamidou|126|36.82,3.01
Atamaría|621|37.60,-0.81
Puerto del Carmen|739|28.92,-13.67
Tulu Bolo|638|8.67,38.22
Barnet|30|51.65,-0.20
Maros|220|-5.01,119.57
Birpara|65|26.70,89.15
Cherpulassery|369|10.88,76.31
Suong|2395|11.91,105.66
Kurye|928|35.21,127.46
Chmistâr|2087|33.96,36.02
Tokai|552|6.03,100.41
Taman Universiti|367|1.53,103.62
Taman Scientex|367|1.51,103.92
Ozezebiri|545|4.77,6.20
Rivas|2396|11.44,-85.83
Ypenburg|364|52.04,4.37
Zahir Peer Mamay Wala|11|29.18,71.35
Petrovskaya|1027|55.55,37.78
Lazarevskoye|357|43.91,39.33
Kudrovo|1689|59.90,30.51
Burj Islām|433|35.67,35.80
Mpwapwa|408|-6.35,36.48
Kisesa|296|-2.55,33.03
Chato|848|-2.64,31.77
Masany|912|51.53,31.23
Kayunga|185|0.70,32.89
Ashmont|466|42.28,-71.07
Eagle Foothills|1039|43.74,-116.39
Cát Bà|116|20.73,107.05
Oranjestad|2397|12.52,-70.03
Socorro|518|6.47,-73.26
Arivonimamo|1809|-19.02,47.18
Pitanga|156|-24.76,-51.76
Eshtehārd|225|35.73,50.37
Sombrio|456|-29.11,-49.62
Soledade|217|-28.82,-52.51
Nyêmo|365|29.44,90.15
Anchieta|574|-20.81,-40.65
Jarabacoa|1606|19.12,-70.64
Xihu|27|35.45,119.24
Multai|148|21.77,78.26
Holenarasipura|33|12.79,76.24
Giżycko|1267|54.04,21.76
Vila Galvão|14|-23.47,-46.58
Ramallo|514|-33.49,-60.01
Shūrash|361|35.52,44.84
Luoyu|72|33.84,105.23
Friedberg|213|48.36,10.98
Radcliffe|30|53.56,-2.32
Talāja|45|21.35,72.04
Tebourba|1743|36.83,9.84
Qarek|75|38.37,76.99
Winter Park|322|28.60,-81.34
Carney|517|39.39,-76.52
Southlake|131|32.94,-97.13
Gérakas|457|38.02,23.86
Pind Dadan Khan|11|32.59,73.04
Arari|343|-3.45,-44.78
Marhaura|183|25.97,84.87
San Carlos|79|37.51,-122.26
Yishikuli|75|38.49,77.20
Kareli|148|22.92,79.06
Sesheke|1562|-17.48,24.30
Săcele|993|45.62,25.71
Araklı|1022|40.94,40.06
Anhua|72|33.51,105.05
Kushchyovskaya|357|46.56,39.63
Bhongaon|102|27.26,79.18
Baddi|1250|30.96,76.79
Puerto Escondido|988|15.86,-97.07
Marigliano|349|40.92,14.46
Haji Zeynalabdin|672|40.62,49.56
Paraparaumu|740|-40.92,175.02
Woodstock|584|34.10,-84.52
Pānakkudi|64|8.32,77.58
Serra Negra|14|-22.61,-46.70
Lomme|1029|50.64,2.99
Huyanghe|75|44.70,84.83
Metamórfosi|457|38.07,23.76
Delbrück|317|51.77,8.56
Malvar|345|14.04,121.16
East Hill-Meridian|399|47.41,-122.17
Winnenden|497|48.88,9.40
Vierzon|1383|47.22,2.07
Niles|113|42.02,-87.80
Gadhada|45|21.97,71.58
Pūlakkōd|369|11.31,75.95
Laplace|760|30.07,-90.48
Upper Dir|62|35.21,71.88
Ati|2259|13.21,18.34
Westchester|322|25.75,-80.33
Sasovo|557|54.35,41.92
Triunfo|217|-29.94,-51.72
El Idrissia|960|34.45,2.53
Faaa|2398|-17.56,-149.60
Mitú|2399|1.26,-70.24
Yemanzhelinsk|272|54.75,61.32
Canosa di Puglia|854|41.22,16.07
Prainha|215|-1.80,-53.48
Ujeścisko-Łostowice|605|54.32,18.60
Gihombo|1256|-2.22,29.23
Mukeriān|191|31.95,75.62
San Rafael del Sur|330|11.85,-86.44
Shiyeli|774|44.17,66.73
Springe|580|52.21,9.55
Pāsārgād|260|30.20,53.18
Tsiombe|1860|-25.30,45.48
Aringay|1261|16.39,120.35
Frattamaggiore|349|40.94,14.28
Kfar Yona|947|32.32,34.94
Atascadero|79|35.49,-120.67
Tongeren|563|50.78,5.46
Deinze|563|50.98,3.53
Kent|346|41.15,-81.36
Łowicz|478|52.11,19.95
Wangaratta|53|-36.36,146.32
Ariyānkuppam|464|11.90,79.81
Karumālūr|369|10.13,76.28
Kisesa|972|-3.08,34.15
Dembech’a|627|10.55,37.48
San Paolo|854|41.12,16.79
Khovd|2400|48.01,91.64
Blenheim|2401|-41.52,173.95
Shar’ya|925|58.37,45.52
Tequisquiapan|196|20.52,-99.89
Jingui|40|38.50,106.42
Santa Elena de Uairén|328|4.60,-61.11
Fayfā’|1058|17.28,43.14
Amdjarass|2402|16.07,22.84
Villa General San Martín|1438|-31.44,-68.52
Kottārakara|369|9.00,76.77
Mandalī|1246|33.75,45.56
Levittown|2403|18.45,-66.18
Puerto Asís|1984|0.51,-76.50
Mavoor|369|11.27,75.92
San Miguel Ajusco|15|19.22,-99.20
Gloucester|466|42.61,-70.66
Waterloo|1160|50.71,4.40
Mookgophong|940|-24.52,28.72
Gemas|750|2.58,102.61
Lobatse|2404|-25.22,25.68
Ghauspur|17|28.14,69.08
Charneca de Caparica|1520|38.62,-9.19
Soledad|386|8.16,-63.57
Arteixo|887|43.30,-8.51
Mathba|1152|22.29,89.96
Shāhbāzpur Town|77|24.05,91.17
Tallkalakh|402|34.67,36.26
Nicholasville|490|37.88,-84.57
Augustów|884|53.84,22.98
Oak Park|475|42.46,-83.18
Einbeck|580|51.82,9.87
Tu Bông|521|12.77,109.30
Akora Khattak|62|34.00,72.13
Atronie|1644|7.15,-2.40
Anyinam|1339|6.38,-0.55
Highland Park|113|42.18,-87.80
Saint-Médard-en-Jalles|963|44.90,-0.72
Gounou Gaya|1919|9.63,15.51
Pilāni|94|28.37,75.60
Campo Magro|156|-25.37,-49.45
Sovetskaya Gavan’|494|48.97,140.29
Sardrūd|230|38.03,46.15
Morales|847|2.75,-76.63
Bom Jardim|43|-22.15,-42.42
Karakoçan|653|38.95,40.03
Sidi Amrane|2243|33.50,6.01
Devarkonda|42|16.69,78.92
Vechta|580|52.73,8.29
Hucknall|30|53.03,-1.20
Rājgarh|148|24.01,76.73
Karambi|1256|-2.32,29.24
Thiais|141|48.76,2.40
Naumburg|1021|51.15,11.81
Karahrūd|590|34.06,49.64
Tangub|419|8.06,123.75
Dachang Shandao|29|39.28,122.60
Sanana|1121|-2.06,125.98
Mīnād|369|8.85,76.70
Bergen|418|52.67,4.70
Carpentras|362|44.06,5.05
Nedumbassery|369|10.16,76.40
Vertientes|789|21.26,-78.15
Nuozhadu|48|22.58,100.27
L'Haÿ-les-Roses|141|48.78,2.34
Hengchun|35|22.00,120.74
Armavir|2121|40.16,44.04
Buyende|1563|1.15,33.16
Tongxi|1|30.00,106.13
Lukuledi|1392|-10.57,38.80
Laylá|74|22.29,46.72
Yantai|1|30.15,107.32
Waegwan|598|35.99,128.40
Anajás|215|-0.99,-49.94
Micolene|404|-16.73,39.23
Vyanda|2405|-4.10,29.61
Biritiba Mirim|14|-23.57,-46.04
Uychi|430|41.03,71.85
Kimokawa|209|34.88,135.37
Bushekeri|1256|-2.42,29.09
La Rinconada|1013|-14.63,-69.45
Elizabethtown|490|37.69,-85.86
Austintown|346|41.10,-80.76
North Cowichan|459|48.84,-123.69
Ajab Shīr|230|37.48,45.89
Coyula|219|20.66,-103.23
Yunlong|1|30.52,107.64
Seýdi|1052|39.48,62.91
Itapissuma|187|-7.78,-34.89
Canguaretama|358|-6.38,-35.13
Rājūra|13|19.78,79.36
Nardò|854|40.18,18.03
Meijiang|1|28.26,109.03
Bilāri|102|28.62,78.80
Campanhã|994|41.16,-8.57
Mūvattupula|369|9.98,76.58
Egham|30|51.43,-0.55
Pedras de Fogo|383|-7.40,-35.12
East Palo Alto|79|37.47,-122.14
South Gate|517|39.13,-76.63
Adūr|369|9.16,76.73
Zouan-Hounien|1025|6.92,-8.21
Menton|362|43.78,7.50
Caotang|1|31.09,109.62
Labutta|1035|16.15,94.76
Yau Ma Tei|1931|22.31,114.17
Kawasi|1121|-1.59,127.41
Pueblo West|425|38.35,-104.72
Walwadi|13|20.92,74.76
Kaitaichi|274|34.37,132.53
Puthuppally|369|9.56,76.57
Ahmed Bel Hadj|800|36.80,7.61
Rāisinghnagar|94|29.54,73.45
Mīrānpur Katra|102|28.03,79.67
Kidarakulam|369|8.57,76.99
Winterswijk|1238|51.97,6.72
Bilzen|563|50.87,5.52
Port Chester|31|41.00,-73.67
Paty do Alferes|43|-22.43,-43.42
Kuttuparamba|369|11.83,75.57
Isawa|1196|35.65,138.63
Nalong|4|22.04,112.21
Holbæk|2041|55.72,11.71
Dzyarzhynsk|1420|53.68,27.13
Cativá|1778|9.36,-79.83
Sebauh|707|3.12,113.27
Psie Pole Zawidawie|449|51.15,17.11
Kirovsk|804|67.61,33.67
Pinotepa Nacional|988|16.34,-98.05
Betong|1656|5.77,101.07
Princeton|914|40.35,-74.66
Rembau|750|2.59,102.09
Ārangaon|13|19.03,74.71
Yamaguma|194|33.42,130.61
Fort Cavazos|131|31.13,-97.78
LaGrange|584|33.04,-85.03
Alushta|808|44.68,34.41
Pakridayal|183|26.56,85.05
São Gabriel do Oeste|351|-19.40,-54.57
Tuomuwusitang|75|38.36,77.23
Dhanera|45|24.51,72.02
Kalur Kot|11|32.16,71.27
Iguaba Grande|43|-22.84,-42.23
Barra do Bugres|495|-15.07,-57.18
Chengamanād|369|10.15,76.34
Fălticeni|1727|47.45,26.30
Tokmak|431|47.26,35.71
Lākheri|94|25.67,76.18
Kalavoor|369|9.57,76.33
Abalak|1309|15.45,6.28
Ciro Redondo|1381|22.02,-78.70
Mekla|1590|36.68,4.26
Az Zabadānī|1558|33.72,36.10
Salem|1566|42.79,-71.20
Bang Phae|1509|13.69,99.93
Burirchar|1152|22.14,90.21
Lower Wong Tai Sin Estate (I & II)|675|22.34,114.19
Sola|1338|58.89,5.65
Purificación|562|3.86,-74.93
Cambuí|110|-22.61,-46.06
Lawksawk|1200|21.25,96.87
Turek|559|52.02,18.50
Behror|94|27.89,76.28
Gaggenau|497|48.80,8.33
Srandakan|744|-7.94,110.25
Opelika|1110|32.65,-85.38
Alma|173|48.55,-71.65
Stanford-le-Hope|30|51.52,0.43
Louvain-la-Neuve|1160|50.67,4.61
Saint-Laurent-du-Var|362|43.67,7.19
Begoro|1339|6.39,-0.38
Saintes|963|45.75,-0.63
Reddipālaiyam|64|13.11,80.12
Boxtel|1038|51.59,5.33
Boon Lay|52|1.31,103.69
Rahway|914|40.61,-74.28
Jinotepe|2311|11.85,-86.20
Sevenoaks|30|51.27,0.19
Arad|1057|31.26,35.21
Kozluk|646|38.19,41.48
Sidi Okba|1139|34.75,5.90
Zunheboto|1413|25.97,94.52
Silistra|2406|44.12,27.26
North Chicago|113|42.33,-87.84
Geesthacht|995|53.44,10.37
’Aïn Abid|652|36.23,6.94
Rajaori|229|33.38,74.31
Santa Vitória do Palmar|217|-33.52,-53.37
Nirasaki|1196|35.70,138.45
Constanza|1606|18.91,-70.74
Kidsgrove|30|53.09,-2.24
Hamar|2407|60.79,11.07
Morristown|441|36.21,-83.29
Escárcega|1093|18.61,-90.75
Abqaiq|259|25.93,49.67
Courcelles|1160|50.46,4.37
Jarrow|30|54.98,-1.48
Tabou|729|4.42,-7.35
Setabganj|312|25.81,88.46
Sankagiri|64|11.48,77.87
Mharal Bk|13|19.25,73.18
Dassa-Zoumè|2190|7.75,2.18
Maināguri|65|26.56,88.82
Nedumpana|369|8.91,76.69
N’Gaous|896|35.55,5.61
Garzón|768|2.20,-75.63
Montalbán|190|10.21,-68.33
Cândido Mota|14|-22.75,-50.39
Dabola|1537|10.74,-11.11
Bačka Palanka|1108|45.25,19.40
Puttankulam|369|8.81,76.72
Cheshire|1357|41.50,-72.90
Sāgwāra|94|23.68,74.02
Nāgar Karnūl|42|16.48,78.32
Branford|1357|41.28,-72.82
Piraju|14|-23.19,-49.38
Obama|970|35.50,135.75
Paung|657|16.62,97.46
Ibrāhīmpatnam|177|16.58,80.51
Mzimba|1005|-11.90,33.60
Haan|317|51.19,7.01
Minamata|420|32.22,130.40
Bujaru|215|-1.51,-48.04
Rochefort|963|45.94,-0.97
Chaotian|2|32.64,105.89
Malakoff|141|48.82,2.30
Arvayheer|2408|46.26,102.78
Singojuruh|95|-8.32,114.23
Vadakku Valliyūr|64|8.38,77.61
Jāmtāra|238|23.96,86.80
Espigão dOeste|546|-11.52,-61.01
Gürpınar|6|40.99,28.60
Muritiba|111|-12.63,-38.99
Pingshan|1|30.10,107.42
Dā‘il|1630|32.75,36.13
Giv'at Shmuel|665|32.08,34.85
Draa Ben Khedda|1590|36.73,3.96
Khedbrahma|45|24.03,73.05
Raytown|616|39.01,-94.46
Komtikas|1887|6.96,35.56
Kyegegwa|1090|0.50,31.04
Mława|178|53.11,20.38
Xichuan|72|35.03,106.06
Mlandizi|962|-6.70,38.73
Qahderījān|204|32.58,51.45
South Horizons|1315|22.24,114.15
Tirukkalikkunram|64|12.61,80.06
Umm Şalāl Muḩammad|2409|25.42,51.41
Bagong Pagasa|93|14.66,121.03
Talakkolattur|369|11.35,75.76
Xàtiva|382|38.99,-0.52
Santarém|2091|39.23,-8.69
Lamerd|260|27.33,53.18
Bela|201|26.23,66.31
Pālkonda|177|18.60,83.76
Marfil|197|21.00,-101.29
Riesa|530|51.31,13.29
George Town|2410|19.29,-81.37
Nueva Imperial|1034|-38.74,-72.95
Newtownards|788|54.59,-5.69
Fruit Cove|322|30.11,-81.64
Guaçuí|574|-20.78,-41.68
Atimonan|345|14.00,121.92
Collo|1219|37.01,6.56
Kiskunhalas|1570|46.43,19.48
Cheruthazham|369|12.08,75.26
Dhāri|45|21.33,71.03
Sosnogorsk|1015|63.60,53.89
Alaquàs|382|39.46,-0.46
Didcot|30|51.61,-1.24
Amballūr|369|10.43,76.26
Koovappady|369|10.16,76.49
Trutnov|1676|50.56,15.91
Rosario de la Frontera|573|-25.80,-64.97
Thal|62|35.48,72.24
Port Huron|475|42.97,-82.42
Smach Mean Chey|2349|11.55,103.04
Chendamangalam|369|10.16,76.23
Tewksbury|466|42.61,-71.23
Glenville|31|42.93,-74.05
Tela|1085|15.77,-87.47
Vega Baja|2411|18.44,-66.39
Franklin Square|31|40.71,-73.68
Ingenio|739|27.92,-15.43
Nelson|30|53.83,-2.20
Draveil|141|48.68,2.41
Jewar|102|28.12,77.56
Trelleborg|761|55.38,13.16
Nawāpāra|315|20.97,81.86
Pitou|35|23.89,120.48
Yehud-Monosson|665|32.03,34.88
Santa Isabel|160|32.63,-115.57
Inca|658|39.72,2.91
Tarsadi|45|21.47,72.95
Ner|13|20.49,77.87
Oak Ridge|441|36.01,-84.27
Timaru|688|-44.40,171.25
Xindian|48|25.28,101.56
Oelde|317|51.83,8.15
Flandes|562|4.29,-74.82
Longfellow Community|697|44.94,-93.23
Tambunan|593|5.72,116.40
Nyabitekeli|1256|-2.35,29.03
Southgate|475|42.21,-83.19
Iúna|574|-20.35,-41.54
Morozovsk|290|48.35,41.83
As Sarw|867|31.24,31.65
Qingxi|1|29.80,107.46
Limoeiro do Ajuru|215|-1.90,-49.38
Mbandjok|248|4.45,11.90
Saint-Leu|1305|46.73,4.50
Piton Saint-Leu|1324|-21.22,55.32
Colwyn Bay|752|53.29,-3.73
Machiya|23|35.75,139.78
Zernograd|290|46.85,40.31
Cocula|219|20.37,-103.82
Shīnḏanḏ|524|33.30,62.15
Saito|710|32.08,131.40
Ţayyibat al Imām|631|35.27,36.71
East Haven|1357|41.28,-72.87
Brunssum|1492|50.95,5.97
Paratinga|111|-12.69,-43.18
Upper Alton|113|38.91,-90.15
San Roque|444|36.21,-5.38
Vijayapuram|369|9.59,76.56
Johnston|1195|41.82,-71.51
Burntwood|30|52.68,-1.93
Husainābād|238|24.53,84.00
Seonghwan|461|36.92,127.13
Olhão|1848|37.03,-7.84
Saint-Sébastien-sur-Loire|832|47.21,-1.50
Santiago Sacatepéquez|2146|14.64,-90.68
Budaörs|1836|47.46,18.96
Hajīn|943|34.70,40.83
Atwater|79|37.35,-120.61
Udaipurwati|94|27.73,75.47
Bucak|1648|37.46,30.59
Jandiāla Gurū|191|31.56,75.03
Bachhraon|102|28.93,78.23
Bielawa|449|50.69,16.62
Krotoszyn|559|51.70,17.44
Hōshakuji|577|36.63,139.98
Galdakao|790|43.23,-2.84
Ténès|1234|36.51,1.31
Mapun|1082|6.97,118.51
Leusden|743|52.13,5.43
Shuanglong|1|29.96,107.20
Totana|621|37.77,-1.50
Ban Phan Don|1437|17.14,102.97
Carrickfergus|788|54.72,-5.81
Irinjālakuda|369|10.34,76.21
West Falls Church|644|38.86,-77.19
Wutan|1|29.26,106.06
Shahhat|1445|32.80,21.87
Tequila|219|20.88,-103.84
Renwāl|94|27.16,75.36
Williamsport|198|41.24,-77.00
Mehoni|2086|12.80,39.64
Wonji|638|8.45,39.22
Bulung’ur Shahri|510|39.76,67.27
Redondela|887|42.28,-8.61
Wongsorejo|95|-7.99,114.40
Kumbalam|369|9.91,76.31
Ilula|1150|-7.68,36.04
Duluth|584|34.00,-84.14
São João dos Inhamuns|122|-6.00,-40.28
Basni|94|27.17,73.65
Santa Cruz Cabrália|111|-16.28,-39.02
Kampong Masjid Tanah|520|2.35,102.12
Bochnia|385|49.97,20.43
Timbiras|343|-4.26,-43.94
Fort Bragg|347|35.14,-79.01
Tabira|187|-7.59,-37.54
South Horizons (Estate)|1315|22.24,114.15
Kamaterón|457|38.06,23.71
Alegre|574|-20.76,-41.53
San Fernando|516|24.85,-98.15
Codajás|135|-3.84,-62.06
San Sebastián|1678|14.56,-91.65
Russellville|1148|35.28,-93.13
Pacasmayo|304|-7.40,-79.57
Morigaon|334|26.25,92.35
Ciutadella|658|40.00,3.84
Leighton Hill|1276|22.28,114.18
Madhugiri|33|13.66,77.21
Idar-Oberstein|1080|49.71,7.31
Urakam|369|11.05,75.99
Le Chesnay|141|48.82,2.12
Khowrzūq|204|32.78,51.65
Navolato|389|24.77,-107.70
Garh Maharaja|11|30.83,71.90
Kendal|30|54.33,-2.75
Wetter|317|51.39,7.39
Islāmnagar|102|28.33,78.73
Ariyalūr|64|11.14,79.08
Damāvand|41|35.72,52.07
Sanford|347|35.48,-79.18
Harker Heights|131|31.08,-97.66
Ponmana|369|9.01,76.52
Consett|30|54.85,-1.83
Makak|248|3.55,11.03
Dongwenquan|1|29.46,106.86
Blankenfelde-Mahlow|1212|52.34,13.41
Huşi|1871|46.67,28.06
Mahendragarh|232|28.27,76.15
Mudalgi|33|16.34,74.97
Burbank|113|41.73,-87.78
Nakrekal|42|17.16,79.43
Maó|658|39.89,4.27
Monterusciello|349|40.87,14.08
Tournefeuille|582|43.59,1.32
Muikamachi|393|37.07,138.88
Unamaucheri|64|12.86,80.11
New Bani Sewif City|936|29.04,31.12
Tanah Merah|528|5.80,102.15
Gorai|13|19.25,72.78
Witney|30|51.78,-1.49
Selçuk|100|37.95,27.37
Mendī|638|9.80,35.10
Budaka|1563|1.00,33.93
Tame|1714|6.46,-71.74
Jahanian Shah|11|31.81,72.28
Shizhi|1|30.05,107.79
Aldoar|994|41.17,-8.67
Trenggalek|95|-8.08,111.71
Gragnano|349|40.69,14.52
Mastung|201|29.80,66.85
Marion|360|40.56,-85.66
Cernusco sul Naviglio|235|45.53,9.33
Inkhil|1630|33.02,36.13
Heswall|30|53.33,-3.10
Best|1038|51.51,5.39
Ipatovo|664|45.72,42.91
Kalgoorlie|124|-30.75,121.47
Itaperuçu|156|-25.22,-49.35
Chŏngju-si|900|39.69,125.21
Clichy-sous-Bois|141|48.91,2.55
Kitui|2412|-1.37,38.01
Mioveni|1386|44.96,24.94
Paripiranga|111|-10.69,-37.86
Kaeng Khro|1974|16.11,102.26
Piraí|43|-22.63,-43.90
Granite City|113|38.70,-90.15
Shiqiao|72|34.15,105.13
Uttamapālaiyam|64|9.81,77.33
San Simon|607|15.00,120.78
Boaco|2413|12.47,-85.66
Khandela|94|27.60,75.50
Póvoa de Varzim|994|41.38,-8.76
Milford Mill|517|39.35,-76.77
Maki|393|37.75,138.88
Ixtapa|219|20.72,-105.21
Sirsāganj|102|27.06,78.69
Layka|75|37.08,79.73
Shelek|2195|43.60,78.26
Tocache|2083|-8.19,-76.52
Bibai|154|43.32,141.86
Unecha|671|52.84,32.69
Dikwa|295|12.04,13.92
Nova Santa Rita|217|-29.85,-51.28
Lake in the Hills|113|42.18,-88.33
Sainte-Julie|173|45.58,-73.33
Bethlehem|1300|31.70,35.20
Krimpen aan den IJssel|364|51.92,4.60
Hendījān|378|30.24,49.71
Ouled Haddaj|1999|36.71,3.34
Carmo do Paranaíba|110|-19.00,-46.32
Lillehammer|2407|61.12,10.47
Tandag|860|9.08,126.20
Evans|584|33.53,-82.13
Swarzędz|559|52.41,17.09
Krasnoarmeyskaya|357|45.37,38.21
O'Fallon|113|38.59,-89.91
Santa Clara|1134|-10.19,15.43
Chodavaram|177|17.83,82.94
Manhala|11|31.53,74.55
Mugumu|1218|-1.85,34.70
Kasaali|185|-0.62,31.55
Boumerdas|1999|36.77,3.48
Umarkot|315|19.67,82.21
Wadayama|209|35.32,134.87
Senftenberg|1212|51.53,14.00
Touboro|1751|7.77,15.36
Mariel|1852|22.99,-82.75
Touba|1592|8.28,-7.68
Asse|563|50.91,4.20
Kokhma|704|56.93,41.09
Oyabe|693|36.67,136.85
Chaumont|930|48.11,5.14
Mullaittivu|1268|9.27,80.81
Agoo|1261|16.08,120.10
Ogawamachi|243|36.05,139.27
Germī|699|39.02,48.08
Ferdows|1173|34.02,58.17
Grzegórzki|385|50.06,19.97
Crevillente|382|38.25,-0.81
Carlsbad|532|32.42,-104.23
Turrialba|2236|9.90,-83.68
Saint-Étienne-du-Rouvray|1210|49.38,1.10
Hupari|13|16.62,74.40
Mollendo|278|-17.02,-72.01
Hajira|426|33.77,73.89
Cheadle Hulme|30|53.38,-2.19
Lasem|179|-6.69,111.45
Yara|1189|20.27,-76.95
Suār|102|29.03,79.06
Humberto de Campos|343|-2.60,-43.46
Ballymena|788|54.86,-6.28
Razgrad|2414|43.53,26.52
Jaguaré|574|-18.91,-40.08
Senhora da Hora|994|41.19,-8.65
Meyzieu|572|45.77,5.00
Devadurga|33|16.42,76.94
Manoharpur|94|27.30,75.95
Agüimes|739|27.91,-15.45
Kangdong-ŭp|90|39.14,126.10
Ferry Pass|322|30.51,-87.21
Sumiyoshi|396|34.75,138.25
Marinha Grande|1454|39.75,-8.93
Kingman|188|35.19,-114.05
Pallanza-Intra-Suna|372|45.94,8.57
Sueca|382|39.20,-0.31
Bregenz|2052|47.50,9.75
Candelária|217|-29.67,-52.79
Dayr Ḩāfir|145|36.16,37.71
Orcutt|79|34.87,-120.44
Póvoa de Santa Iria|579|38.86,-9.06
Masterton|740|-40.96,175.66
Nāhan|1250|30.56,77.29
Quelele|656|11.87,-15.63
Yerres|141|48.72,2.49
Três Marias|110|-18.21,-45.24
Coromandel|110|-18.47,-47.20
Kasempa|875|-13.46,25.83
Henderson|490|37.84,-87.59
Lādwa|232|29.99,77.05
Quezaltepeque|1482|13.83,-89.27
Needham|466|42.28,-71.23
Gil|191|30.85,75.86
Gagarin|822|55.55,35.00
Crown Point|360|41.42,-87.37
Piracuruca|363|-3.93,-41.71
Wangu|1|29.68,105.94
Gunupur|267|19.08,83.81
Carinhanha|111|-14.30,-43.77
Avinashi|64|11.19,77.27
Montbéliard|1305|47.51,6.80
Sarny|1024|51.34,26.61
Santa Cruz das Palmeiras|14|-21.83,-47.25
Vihti|460|60.42,24.32
Oba|240|36.55,32.06
Big Spring|131|32.25,-101.48
El Marsa|1175|27.10,-13.42
Rota|444|36.62,-6.36
Kotagiri|64|11.42,76.86
Kelaniya|473|6.96,79.92
N'zeto|1088|-7.23,12.87
Bissikrima|1537|10.85,-10.93
Saint-Cloud|141|48.85,2.20
Sarno|349|40.81,14.62
M’Bengué|655|10.00,-5.90
Jalpatagua|1364|14.14,-90.01
Catabola|773|-12.15,17.28
Dracut|466|42.67,-71.30
Busumbala|1634|13.34,-16.69
San Miguel|810|9.87,-84.06
Ibimirim|187|-8.54,-37.69
Tiaoshi|1|29.28,106.64
Manyama|875|-12.31,25.85
Allston|466|42.36,-71.13
Garupá|868|-27.48,-55.83
Sikka|45|22.43,69.84
Yakuplu|6|40.99,28.68
Guanzhuang|1|28.51,109.01
Panipat Taraf Rajputan|232|29.36,76.94
Gbapleu|1025|6.48,-7.17
Valente|111|-11.41,-39.46
Sirdaryo|1680|40.84,68.66
Vaihingen an der Enz|497|48.94,8.96
La Salud|1863|22.87,-82.42
Kondotty|369|11.14,75.97
Minaçu|208|-13.53,-48.22
West Kelowna|459|49.86,-119.58
Schererville|360|41.48,-87.45
Burton|475|43.00,-83.62
Matsubushi|243|35.92,139.81
Yoshioka|298|38.44,140.88
Esztergom|1895|47.79,18.74
Heshan|27|35.52,119.51
Peliyagoda|473|6.97,79.88
Turnu Măgurele|2222|43.75,24.87
Rusera|183|25.75,86.03
Desāīganj|13|20.62,79.96
Ridgecrest|79|35.62,-117.67
Inozemtsevo|664|44.09,43.09
Windsor|1357|41.85,-72.64
Uvarovo|886|51.98,42.26
Eagle Pass|131|28.71,-100.50
Zighout Youcef|652|36.53,6.71
Agawam|466|42.07,-72.61
Gobernador Virasora|793|-28.05,-56.03
Maddūr|33|12.58,77.04
Pilón|1189|19.91,-77.32
Osipovichi|776|53.31,28.63
Utan|32|-6.18,106.95
Nongstoin|1374|25.52,91.26
Weatherford|131|32.76,-97.80
Ituberá|111|-13.74,-39.15
Czerwionka-Leszczyny|901|50.15,18.68
Chillán Viejo|1346|-36.62,-72.13
Moriki|1064|12.87,6.49
Rāikot|191|30.65,75.60
West Elkridge|517|39.21,-76.73
Makuhari|327|35.65,140.05
Ain el Hadjel|1424|35.67,3.88
Maiurno|1004|13.42,33.67
Pomasqui|104|-0.05,-78.45
Dinapur Cantonment|183|25.64,85.02
Tanuma|577|36.37,139.58
Jhālod|45|23.10,74.16
Shwe Lin Ban|68|16.90,96.07
Köthen|1021|51.75,11.97
Partinico|471|38.05,13.12
Kuvandyk|531|51.48,57.36
Karera|148|25.46,78.14
Września|559|52.33,17.57
Sens|1305|48.20,3.28
Cervia|721|44.26,12.35
Pakwach|1237|2.46,31.50
East Chicago|360|41.64,-87.45
Le Gosier|2040|16.21,-61.49
Beluru|707|3.98,114.10
Porto da Folha|455|-9.92,-37.28
Santo Tomás|271|10.76,-74.75
Sabaa Aiyoun|279|33.90,-5.37
Murlīganj|183|25.90,87.00
Gusev|617|54.59,22.20
Laon|1029|49.56,3.63
Itacaré|111|-14.28,-39.00
Soron|102|27.89,78.75
Mondragone|349|41.11,13.89
Amphoe Sikhiu|1467|14.90,101.71
Tecamachalco|180|18.88,-97.73
Santo Antônio do Sudoeste|156|-26.07,-53.73
El Charco|728|2.48,-78.11
Bideford|30|51.02,-4.21
Rochester|30|51.39,0.51
Avola|471|36.91,15.14
Chaupimarca|1970|-10.41,-76.46
Kibondo|1030|-3.59,30.72
Yenişehir|91|40.26,29.65
Geislingen an der Steige|497|48.62,9.83
Redmond|467|44.27,-121.17
Änew|1875|37.89,58.52
Boukadir|1234|36.07,1.13
Delfzijl|1017|53.33,6.92
Partille|500|57.74,12.11
Mukher|13|18.71,77.37
Ceper|179|-7.67,110.68
Vandiyūr|64|9.91,78.16
Chuk Yuen|675|22.35,114.19
Alandi|13|18.68,73.90
Bahār|565|34.91,48.44
Nasirshahr|41|35.49,51.14
Nasir Abaad|41|35.61,51.16
Bah-Bah|860|8.61,125.91
Jacksonville|1148|34.87,-92.11
Bignona|1111|12.81,-16.23
Socorro Mission Number 1 Colonia|131|31.64,-106.29
Târnăveni|1117|46.33,24.30
Pabellón de Arteaga|429|22.15,-102.28
Pattāmbi|369|10.80,76.18
Tekkali|177|18.61,84.24
Sue|194|33.59,130.50
Horki|776|54.29,30.99
Duliajan|334|27.36,95.32
Duliajan Oil Town|334|27.36,95.31
Marghera|978|45.45,12.22
Carmona|444|37.47,-5.65
Camas|444|37.40,-6.03
Kombissiri|2415|12.07,-1.34
Manga|2415|11.66,-1.07
Lambersart|1029|50.65,3.03
Ruidian|48|25.53,98.41
Riihimäki|1867|60.74,24.78
Fray Bernardino de Sahagún|981|19.77,-98.58
Gorlice|385|49.66,21.16
Bühl|497|48.70,8.14
Anapu|215|-3.47,-51.20
Kopargo|1653|9.84,1.54
Kaman|1343|39.36,33.72
Pandacaqui|607|15.17,120.65
Kāraippudūr|64|11.06,77.31
Norwood|466|42.19,-71.20
Gangxia|4|22.54,114.06
Kyenjojo|1090|0.63,30.62
Bom Jesus das Selvas|343|-4.48,-46.85
Xizhou|35|24.28,120.69
Nazaré|111|-13.04,-39.01
Foça|100|38.67,26.76
Ambikāpuram|369|10.79,76.65
Karasuk|192|53.74,78.04
Rancharia|14|-22.23,-50.89
Sūryampālaiyam|64|11.40,77.71
Gerede|1213|40.80,32.20
Buturlinovka|306|50.83,40.60
Tula de Allende|981|20.06,-99.34
Motipur|183|26.25,85.16
Kurunegala|2150|7.48,80.37
Isakogorka|782|64.45,40.65
Sanqu|1|29.64,105.62
Toshbuloq|430|40.92,71.58
Qingshizui|120|37.47,101.43
Ālangulam|64|8.86,77.50
Mouzaïa|818|36.47,2.69
Grarem|1925|36.52,6.33
El Copey|601|10.15,-73.96
Addanki|177|15.81,79.97
Shipley|30|53.83,-1.77
Northampton|466|42.33,-72.64
Englewood|914|40.89,-73.97
Hammamet|1182|35.45,7.95
Bemetāra|315|21.72,81.53
Sept-Îles|173|50.20,-66.38
Mühlheim am Main|469|50.12,8.83
Rūdehen|41|35.73,51.91
Warstein|317|51.44,8.35
Randudongkal|179|-7.10,109.32
Bulan|1203|12.67,123.88
Hiji|614|33.37,131.53
Bamba|1423|10.38,-7.15
Formia|130|41.26,13.61
Nanga Eboko|248|4.68,12.37
Cajati|14|-24.74,-48.12
Honchō|154|41.89,140.69
Sandanski|1872|41.57,23.28
Zlatopil|231|49.38,36.22
Tainai|393|38.06,139.41
Lake Magdalene|322|28.07,-82.47
Carauari|135|-4.88,-66.90
Milak|102|28.61,79.17
Losal|94|27.40,74.92
Majayjay|345|14.15,121.47
Kartaly|272|53.06,60.64
Tsushima|702|34.21,129.29
Sequeira|2231|40.55,-7.23
Hāyk’|627|11.30,39.68
Lamin|2354|13.35,-16.43
Longaví|1171|-35.96,-71.68
Alirajpur|148|22.30,74.36
Sa Kaeo|2416|13.81,102.07
Pārdi|45|20.51,72.95
Meissen|530|51.16,13.47
Kochubeyevskoye|664|44.64,41.85
Al Khurmah|63|21.91,42.03
Sumpango|2146|14.65,-90.73
Esquel|1390|-42.91,-71.32
Balapulang|179|-7.05,109.10
Unterschleißheim|213|48.28,11.58
Perry Hall|517|39.41,-76.46
Bearsden|489|55.92,-4.33
Makutano|2006|1.26,35.10
Zhifeng|1|29.65,105.78
Maryville|441|35.76,-83.97
Zheleznogorsk-Ilimskiy|491|56.58,104.13
Bozyazı|558|36.11,32.96
Kinwat|13|19.63,78.20
Wood Green|30|51.60,-0.12
San Felipe|197|21.48,-101.22
Marapanim|215|-0.72,-47.70
Pasan|148|23.16,81.93
Lālgola|65|24.42,88.25
Goioerê|156|-24.18,-53.03
Utraula|102|27.32,82.42
Luwingu|1229|-10.26,29.93
Uithoorn|418|52.24,4.83
Ghazaouet|1249|35.10,-1.86
Mananwala|11|31.59,73.69
Baikunthpur|315|23.26,82.56
Nālūt|2417|31.87,10.98
Migdal Ha‘Emeq|1783|32.68,35.24
Jowai|1374|25.44,92.19
Ankazobe|237|-18.32,47.12
Khust|1304|48.17,23.30
Yangiqo‘rg‘on|430|41.19,71.72
Courtenay|459|49.69,-124.99
Oliva|382|38.92,-0.12
Bushey|30|51.64,-0.36
Ochira|369|9.13,76.51
An Trạch|1067|9.07,105.40
Miracema|43|-21.41,-42.20
Rāpar|45|23.57,70.65
Ambodifotatra|2160|-16.98,49.85
Hobart|360|41.53,-87.26
Massaguet|2234|12.48,15.44
Ölgii|2418|48.97,89.96
Ben Mehidi|1890|36.77,7.91
Terme|723|41.21,36.97
Jammu Cantonment|229|32.70,74.86
Chortkiv|1069|49.02,25.80
Frankfort|490|38.20,-84.87
Bānswāda|42|18.38,77.88
Nanya|1|31.08,108.09
Rich|1615|32.26,-4.50
Conceição das Alagoas|110|-19.91,-48.39
Mehlville|616|38.51,-90.32
Bang Bo District|733|13.58,100.82
Rufā‘a|815|14.76,33.37
Neuburg an der Donau|213|48.73,11.19
Hosadurga|33|13.80,76.28
Majie|72|33.46,104.96
Ramanayyapeta|177|16.95,82.24
Trappes|141|48.77,2.02
Greer|1379|34.94,-82.23
Voúla|457|37.84,23.78
Elburgon|526|-0.30,35.81
Hutan Melintang|410|3.88,100.93
Aioi|209|34.80,134.47
Sant Pere de Ribes|182|41.26,1.77
Kungyangon|68|16.44,96.02
San Donato Milanese|235|45.41,9.27
Gierłoż|1267|54.08,21.50
Yio Chu Kang|52|1.39,103.85
Lansing|113|41.56,-87.54
Harrison|31|40.97,-73.71
Prata|110|-19.31,-48.92
Narra|1082|9.27,118.40
Aiud|1916|46.31,23.72
Passira|187|-8.00,-35.58
Monterey|79|36.60,-121.89
Rodez|582|44.35,2.57
Mīnjūr|64|13.28,80.26
West Islip|31|40.71,-73.31
Desert Hot Springs|79|33.96,-116.50
Geilenkirchen|317|50.97,6.12
Kpandu|1434|7.00,0.29
Sonāmukhi|65|23.31,87.41
Fukiage-fujimi|243|36.10,139.45
Zheshan|27|36.15,118.95
Kiến An|633|10.57,105.37
Kukshi|148|22.21,74.76
Zeitz|1021|51.05,12.14
Kansad|45|21.07,72.88
American Fork|1107|40.38,-111.80
Rendsburg|995|54.30,9.67
Mytilene|2419|39.11,26.56
Saky|808|45.13,33.60
Ippy|1736|6.27,21.22
Bergerac|963|44.85,0.48
Kālāvad|45|22.21,70.38
Tomilino|1027|55.66,37.95
Higashikagawa|689|34.21,134.34
Olindina|111|-11.37,-38.33
Novyi Rozdil|325|49.47,24.13
Jashpur Nagar|315|22.89,84.14
Arapoti|156|-24.16,-49.83
Dabat|627|12.98,37.77
Gutin|638|9.57,36.64
Wacha|1887|7.15,35.82
Māvelikara|369|9.26,76.56
Pokhvistnevo|283|53.65,52.13
Dalnerechensk|502|45.93,133.74
Segrate|235|45.49,9.30
Central|760|30.55,-91.04
Hadapu Zhen|72|34.23,104.22
Newburgh|31|41.50,-74.01
Truskavets|325|49.28,23.50
Dhanaura|102|28.96,78.26
Patigi|302|8.73,5.76
Buri Ram|2420|14.99,103.10
Turubah|501|28.26,42.92
Maisí|937|20.25,-74.15
Jalgaon Jamod|13|21.05,76.53
Pallipuram|369|9.76,76.36
Annemasse|572|46.19,6.24
Vinaròs|382|40.47,0.48
Rio Pardo de Minas|110|-15.61,-42.54
Sujānpur|191|32.32,75.61
Annigeri|33|15.43,75.43
Adrogué|514|-34.80,-58.38
Busogo|1335|-1.56,29.54
La Garde|362|43.12,6.01
Juan Griego|1104|11.08,-63.97
Piravam|369|9.87,76.50
Álvares Machado|14|-22.08,-51.47
Kraksaan|95|-7.76,113.40
Chamblee|584|33.89,-84.30
Tampin|750|2.47,102.23
Schwandorf in Bayern|213|49.33,12.11
Ganderbal|229|34.23,74.77
Bardaskan|132|35.26,57.97
Uliyazhathura|369|8.58,76.92
Millville|914|39.40,-75.04
Durango|790|43.17,-2.63
Nhlazatje|747|-26.04,30.79
Thung Song|1608|8.16,99.68
Ulu Kelang|380|3.18,101.77
North Andover|466|42.70,-71.14
Miranda|351|-20.24,-56.38
Bramsche|580|52.41,7.97
Mandi|1250|31.71,76.93
SeaTac|399|47.45,-122.29
Atholi|369|11.39,75.76
Fazilpur|11|32.18,75.07
Elmira|31|42.09,-76.81
Cocal|363|-3.47,-41.56
Newton Mearns|489|55.77,-4.33
Shiggaon|33|14.99,75.22
Plettenberg|317|51.21,7.87
Pandua|65|23.07,88.29
Metepec|189|19.25,-99.60
Spring Valley|79|32.74,-117.00
Ban Chang|1583|12.72,101.06
Amirdzhan|128|40.43,49.98
Stockbridge|584|33.54,-84.23
Whitehorse|2421|60.72,-135.05
Chatan|852|26.31,127.77
Glen Ellyn|113|41.88,-88.07
Tikil Dingay|627|12.98,37.04
Popondetta|2422|-8.77,148.23
Pūnch|229|33.77,74.09
Kandyagash|592|49.47,57.42
Zaventem|563|50.88,4.47
Burgos|607|15.73,120.57
Monroeville|198|40.42,-79.79
Lagunillas|879|8.50,-71.39
Kelkheim|469|50.14,8.45
Ayoun El Atrous|2423|16.66,-9.61
Kottaikādu|64|12.26,79.98
Dobropillya|354|48.47,37.09
Benicia|79|38.05,-122.16
Cruz del Eje|143|-30.73,-64.80
Itabela|111|-16.57,-39.55
Hāngal|33|14.76,75.12
Honda|562|5.21,-74.74
Veendam|1017|53.11,6.88
Hiratachō|1144|35.43,132.82
Talamba|11|30.53,72.24
Jhadeshwar|45|21.71,73.03
Tupanatinga|187|-8.75,-37.34
Sīdī Ghāzī|1181|31.21,31.05
Nuevo México|219|20.76,-103.44
Batubulan|450|-8.62,115.26
Berriozábal|503|16.80,-93.27
Longsha|1|30.64,108.24
Driefontein|747|-26.97,30.44
Miguel Pereira|43|-22.45,-43.47
Daventry|30|52.26,-1.16
Polūr|64|12.51,79.12
Ōuda-yamaguchi|755|34.46,135.95
Fredericksburg|644|38.30,-77.46
Ermont|141|48.99,2.26
Dabajuro|1010|11.02,-70.68
Sheohar|183|26.51,85.29
Jogonalan|179|-7.70,110.54
Miyaodai|194|33.85,130.71
Bezhetsk|684|57.78,36.70
Massamá|579|38.75,-9.28
Vinkovci|2424|45.29,18.80
Suisun|79|38.24,-122.04
Neukirchen-Vluyn|317|51.45,6.55
Perumbavoor|369|10.11,76.47
Bố Hạ|648|21.45,106.20
Gundlupēt|33|11.81,76.69
Lennestadt|317|51.12,8.07
Sachīn|45|21.09,72.88
Lipkovo|2425|42.16,21.59
Aberdeen|1259|45.46,-98.49
Conchal|14|-22.33,-47.17
Sungai Dua|1065|5.44,100.43
Argun|883|43.29,45.87
Kakiri|185|0.42,32.39
Cranberry Township|198|40.68,-80.11
Garfield Heights|346|41.42,-81.61
Cataño|2426|18.44,-66.12
Cornelius|347|35.49,-80.86
Badr|846|30.57,30.71
Koynanagar|13|17.40,73.77
Wegberg|317|51.14,6.28
Lohne|580|52.67,8.24
Casa Branca|14|-21.77,-47.09
Poykovskiy|877|61.00,71.89
Oakdale|697|44.96,-92.96
Pô|2415|11.17,-1.15
Sibulan|333|9.36,123.28
Leichlingen|317|51.11,7.02
Goryachiy Klyuch|357|44.63,39.14
Gölbaşı|890|37.78,37.64
Rillieux-la-Pape|572|45.82,4.90
Gotegaon|148|23.03,79.48
Oak Forest|113|41.60,-87.74
Dronten|1243|52.52,5.72
Machagai|891|-26.93,-60.05
Matosinhos|994|41.18,-8.69
Llallagua|1387|-18.42,-66.58
Shcherbinka|19|55.50,37.56
Kevelaer|317|51.58,6.25
Shangi|1256|-2.40,29.01
Kalwākurti|42|16.66,78.49
Chengjiang|1|29.87,106.38
Yahaba|892|39.61,141.15
Mima|955|34.05,134.14
Sheoganj|94|25.14,73.07
Garner|347|35.71,-78.61
Devanahalli|33|13.25,77.71
Rhennouch|1568|33.94,10.06
Irará|111|-12.05,-38.77
Drexel Hill|198|39.95,-75.29
Vestal|31|42.09,-76.05
North Kingstown|1195|41.55,-71.47
Ojinaga|211|29.57,-104.54
Mkuranga|962|-7.12,39.21
Xinmin|1|30.40,107.39
Ajalpan|180|18.38,-97.26
’Aïn el Hammam|1590|36.56,4.31
Mranggen|179|-7.03,110.52
Polysayevo|537|54.60,86.28
Saalfeld|1099|50.65,11.37
Aleysk|485|52.50,82.77
Pichanal|573|-23.32,-64.22
Tultitlán de Mariano Escobedo|189|19.65,-99.17
Javea|382|38.78,0.17
Leifeng|92|28.20,112.85
Āron|148|24.38,77.42
Villa Dolores|143|-31.95,-65.19
Aleksandrovskoye|664|44.71,43.00
Kamyshlov|216|56.85,62.71
Yitang|28|34.26,117.89
Yinqiao Zhen|48|25.75,100.12
Santa Maria|1261|16.95,120.44
Villemomble|141|48.88,2.50
Jinqiao|0|31.27,121.59
Brierley Hill|30|52.48,-2.12
Batifa|801|37.17,43.01
Saint Helier|2427|49.19,-2.10
Sahavato|2269|-20.60,48.33
Mirnyy|782|62.76,40.34
Shanwa|972|-3.17,33.77
Kagadi|1090|0.94,30.81
Pop|430|40.87,71.11
Kitsuki|614|33.42,131.62
Bella Vista|1148|36.48,-94.27
Melrose|466|42.46,-71.07
Kafr Qāsim|947|32.11,34.98
Fitchburg|534|42.96,-89.47
Bultfontein|539|-28.29,26.15
Muswell Hill|30|51.59,-0.14
Hōjō|583|33.98,132.78
Apaseo el Alto|197|20.46,-100.62
Rincón de Romos|429|22.23,-102.32
Guasipati|328|7.48,-61.90
Byaroza|792|52.53,24.98
Mirandópolis|14|-21.13,-51.10
Wellesley|466|42.30,-71.29
Ukiha|194|33.36,130.75
Dịch Vọng|34|21.03,105.80
Enterprise|1110|31.32,-85.86
Winchester|477|36.13,-115.12
Tizi Gheniff|1590|36.59,3.77
Kintinian|1089|11.60,-9.38
Hadagalli|33|15.02,75.93
Houqiao|48|25.32,98.28
Patran|191|29.96,76.05
Yanaul|293|56.27,54.93
Camiri|167|-20.04,-63.52
San Francisco Acuautla|189|19.35,-98.86
Qiryat Mal’akhi|1057|31.73,34.75
Tharād|45|24.40,71.63
Labasa|2428|-16.43,179.36
Yaguachi Nuevo|109|-2.10,-79.69
Slidell|760|30.28,-89.78
Deli Tua|119|3.51,98.68
Missour|279|33.05,-3.99
Sanctorum|180|19.10,-98.25
Morro Agudo|14|-20.73,-48.06
Panāgar|148|23.29,80.00
Terneuzen|2144|51.34,3.83
Baunatal|469|51.25,9.41
Eséka|248|3.65,10.77
Dāsna|102|28.68,77.52
Bogd|2408|44.67,102.17
Ennis|1076|52.84,-8.99
Kroměříž|1824|49.30,17.39
Sfizef|1124|35.23,-0.24
Pierrefitte-sur-Seine|141|48.97,2.36
West Springfield|466|42.11,-72.62
Dodge City|719|37.75,-100.02
Ban Bang Kadi|1517|14.00,100.55
Lovech|2429|43.13,24.72
Kulittalai|64|10.93,78.41
Sulur|64|11.02,77.13
Mocímboa|1049|-11.32,40.35
Sant Vicenç dels Horts|182|41.39,2.01
Kofelē|638|7.07,38.78
Geldrop|1038|51.42,5.56
Paragould|1148|36.06,-90.50
Szentes|1298|46.66,20.26
El Campello|382|38.43,-0.40
Jhawarian|11|32.36,72.62
Rangia|334|26.45,91.61
Maywood|79|33.99,-118.19
Melgaço|215|-1.80,-50.71
Königsbrunn|213|48.28,10.89
Kolpashevo|525|58.32,82.90
Bungu|962|-7.63,39.06
Zanandore|1908|-3.25,30.11
Le Kremlin-Bicêtre|141|48.81,2.36
Seguin|131|29.57,-97.96
Tapah Road|410|4.17,101.20
Bāmor Kalān|148|24.89,78.15
Sisak|2430|45.47,16.38
Umargām|45|20.20,72.75
Watamu|1508|-3.35,40.02
Welingara|1634|13.40,-16.67
Shirley|31|40.80,-72.87
Livingston|914|40.80,-74.31
Round Lake Beach|113|42.37,-88.09
Martorell|182|41.47,1.93
Longhua|1|29.21,106.21
Sabana de Torres|518|7.39,-73.50
Morón de la Frontera|444|37.12,-5.45
Nalbāri|334|26.44,91.44
Termas de Río Hondo|997|-27.49,-64.86
Kuangshi|49|38.07,114.05
Cheraga|126|36.77,2.96
Dagestanskiye Ogni|508|42.12,48.19
Muchun|934|39.88,69.18
Baesweiler|317|50.91,6.19
Toyoshina|751|36.30,137.90
Traipu|311|-9.97,-37.00
Bad Neuenahr-Ahrweiler|1080|50.54,7.11
Sterling|644|39.01,-77.43
Pallikunnu|369|11.89,75.36
Zolotonosha|949|49.67,32.04
Giannitsá|850|40.79,22.41
Şāfītā|636|34.82,36.12
Margasari|179|-7.09,109.03
Charata|891|-27.22,-61.19
Kurihashi|243|36.13,139.70
Middletown|31|41.45,-74.42
Remuera|203|-36.88,174.80
Nasirabad|17|27.38,67.92
Jaciara|495|-15.97,-54.97
Zhengxing|1|29.46,106.13
Guangcun|97|19.64,109.35
Trittāla|369|10.80,76.13
Elorza|1056|7.06,-69.50
Buurhakaba|1443|2.80,44.08
Vadnagar|45|23.79,72.64
Gasuba|1142|6.72,37.57
Sijunjung|338|-0.70,100.98
Sunbury-on-Thames|30|51.40,-0.42
Jaswantnagar|102|26.88,78.90
Champs-sur-Marne|141|48.85,2.60
Vicuña|1295|-30.04,-70.71
Fountain|425|38.68,-104.70
Sønderborg|1224|54.91,9.79
Saratoga Springs|31|43.08,-73.78
Ehingen|497|48.28,9.73
Zarechnyy|216|56.81,61.33
Newry|788|54.18,-6.34
Nong Phai|2074|15.99,101.06
Santa Rosa de Copán|1918|14.77,-88.78
Afzalgarh|102|29.39,78.67
Monção|343|-3.49,-45.25
Kirkwood|616|38.58,-90.41
Qibray|1194|41.39,69.47
Drexel Heights|188|32.14,-111.03
Dogomet|1537|10.59,-11.18
Tristán Suárez|514|-34.89,-58.57
Chongkan|1|30.16,105.61
Gangāpur|13|19.70,75.01
Deer Park|31|40.76,-73.33
Nedroma|1249|35.01,-1.75
Xinsheng|1|30.84,107.72
Rijssen|1333|52.31,6.52
Melton Mowbray|30|52.77,-0.89
Presidente Tancredo Neves|111|-13.45,-39.42
Mahna|191|30.23,74.99
Wiesloch|497|49.30,8.70
Batken|2328|40.06,70.82
Lafayette|425|39.99,-105.09
Loutété|1601|-4.30,13.85
João Alfredo|187|-7.86,-35.59
Lijun|40|38.19,106.12
Zawyat ech Cheïkh|1114|32.64,-5.92
São José do Norte|217|-32.01,-52.04
Ballitoville|87|-29.54,31.21
Boyabat|2314|41.47,34.77
Neftekumsk|664|44.76,44.99
Al Aşābi‘ah|2287|32.03,12.87
Fridley|697|45.09,-93.26
Allen|1647|-38.98,-67.83
Khmilnyk|807|49.56,27.96
West Scarborough|1883|43.57,-70.39
Queensbury|31|43.38,-73.61
Rāipur|571|30.31,78.09
Samungli|201|30.24,66.92
Aleshtar|824|33.86,48.26
Heiligenhaus|317|51.33,6.97
Charef|960|34.62,2.80
Mī’ēso|638|9.23,40.76
Takahagi|946|36.72,140.72
El Dabaa|1242|31.03,28.44
Almuñécar|444|36.73,-3.69
Matam|2431|15.66,-13.26
Gondomar|994|41.14,-8.53
Nahualá|2155|14.84,-91.32
Porto Belo|456|-27.16,-48.55
Águas Santas|994|41.21,-8.58
Evesham|30|52.09,-1.95
Menuma|243|36.22,139.38
Roslindale|466|42.29,-71.12
Mponela|294|-13.53,33.74
Rodniki|704|57.11,41.74
Kasamwa|848|-2.85,32.43
Eṭ Ṭīra|947|32.23,34.95
Nkoteng|248|4.52,12.03
Aparecida do Taboado|351|-20.09,-51.09
Hanwang|72|33.34,105.01
Mathur|64|13.17,80.25
Prokuplje|253|43.23,21.59
Ashington|30|55.18,-1.56
Luotian|1|30.52,108.56
Sitges|182|41.24,1.81
Lucas|495|-16.33,-55.93
Brufut|1634|13.39,-16.75
Rexburg|1039|43.83,-111.79
Lagoa Vermelha|217|-28.21,-51.53
Phuntsholing|2432|26.85,89.39
Aarschot|563|50.99,4.84
Dorstfeld|317|51.50,7.41
Sundern|317|51.33,8.00
Aix-les-Bains|572|45.69,5.91
Nova Prata|217|-28.78,-51.61
Wheeling|2106|40.06,-80.72
Mantena|110|-18.78,-40.98
Luruaco|271|10.62,-75.15
Shaker Heights|346|41.47,-81.54
Vila do Conde|994|41.35,-8.75
Barcelos|135|-0.97,-62.93
Bhimber|426|32.97,74.08
Iskandar|1194|41.55,69.70
Mutum|110|-19.80,-41.44
Plaque|656|11.88,-15.62
Nowy Dwór Mazowiecki|178|52.43,20.72
Paramonga|1214|-10.67,-77.83
Mililani Town|780|21.45,-158.02
Theniet el Had|1892|35.87,2.03
Quijingue|111|-10.75,-39.21
Novogrudok|759|53.59,25.82
Tomohon|634|1.32,124.80
Bergenfield|914|40.93,-74.00
Marshalltown|1115|42.05,-92.91
Pilar do Sul|14|-23.81,-47.72
Lagoa Seca|383|-7.17,-35.85
Az̧ Z̧āhirīyah|1300|31.41,34.97
Água Azul do Norte|215|-6.79,-50.47
Catemaco|670|18.42,-95.11
Tehri|571|30.39,78.48
Contla|1723|19.33,-98.17
Novoaleksandrovsk|664|45.50,41.23
Māgadi|33|12.96,77.22
Itako|946|35.93,140.55
Gibara|838|21.11,-76.13
Panauti̇̄|226|27.58,85.51
Mertule Maryam|627|10.83,38.27
Kotel’nich|588|58.30,48.34
Kariba|1529|-16.52,28.80
Pūvātūparamba|369|11.27,75.89
Hebao|1|29.57,105.54
Villaviciosa de Odón|89|40.36,-3.90
Cabrero|1078|-37.03,-72.40
Sofifi|1121|0.74,127.56
Guerou|1935|17.08,-12.04
Ōmiya|946|36.55,140.42
Hōryūji|755|34.61,135.74
Sita Road|17|27.03,67.85
Tucker|584|33.85,-84.22
Bouknadel|186|34.12,-6.74
São Miguel do Iguaçu|156|-25.35,-54.24
Bou Hanifia el Hamamat|1573|35.31,-0.05
Ouled Slama Fouaga|818|36.55,3.11
Shakhtarske|329|48.35,36.40
Nutley|914|40.82,-74.16
Bezons|141|48.92,2.21
Mu‘aydhir Rawḑat Rāshid|939|25.26,51.40
Mékhé|851|15.11,-16.62
Kulmbach|213|50.10,11.45
Yunji|1|29.92,107.34
Ninomiya|81|35.30,139.26
Bāspalli|42|17.54,78.36
Roldanillo|123|4.41,-76.15
Ōmachi|751|36.50,137.87
Mulchén|1078|-37.72,-72.24
Atkarsk|374|51.88,45.01
Pombos|187|-8.14,-35.40
Bad Zwischenahn|580|53.18,8.00
Novo Oriente|122|-5.53,-40.77
Selm|317|51.70,7.47
Kirkby in Ashfield|30|53.10,-1.24
Mechernich|317|50.59,6.65
Mahād|13|18.08,73.42
Gabriel Leyva Solano|389|25.66,-108.64
Wickford|30|51.61,0.52
Piscinola|349|40.89,14.23
Lake Jackson|131|29.03,-95.43
Ammi Moussa|1488|35.87,1.11
Boboniessoko|682|6.97,-6.66
Grimma|530|51.23,12.72
Ezhupunna|369|9.82,76.30
Tanout|841|14.97,8.89
Abarkūh|612|31.13,53.28
Awara|970|36.22,136.19
Sānkrāil|65|22.55,88.23
Tuxpan|219|19.56,-103.38
Kalach-na-Donu|321|48.69,43.53
Caransebeş|1754|45.42,22.22
Mae Sai|1770|20.43,99.88
Ribeira|887|42.74,-8.44
Port Moody|459|49.28,-122.82
Bouansa|1601|-4.22,13.76
Lambari d'Oeste|495|-15.32,-58.00
Mirassol d'Oeste|495|-15.68,-58.09
Plum|198|40.50,-79.75
Ismayilli|2433|40.78,48.15
Huruta|638|8.15,39.35
Ch’ench’a|1142|6.25,37.57
Nuwara Eliya|1559|6.97,80.78
Wārāseonī|148|21.76,80.04
Shingū|745|33.73,135.98
Karlskoga|1320|59.33,14.52
Maryborough|105|-25.54,152.70
Beldānga|65|23.93,88.26
Inajá|187|-8.90,-37.82
Friedberg|469|50.34,8.76
Oiapoque|581|3.84,-51.84
Burngreave|30|53.39,-1.46
Arai|393|37.00,138.23
Kętrzyn|1267|54.08,21.38
San Pedro|810|9.93,-84.05
Dashi|72|34.90,105.19
Bali|683|5.89,10.01
San Carlos|1609|-34.79,-54.92
Campos Sales|122|-7.07,-40.38
Xiaodu|1|29.96,105.89
Peñaranda|607|15.35,121.00
Denton|30|53.46,-2.12
Windsor|79|38.55,-122.82
Jilādiguda|42|17.33,78.53
Sausar|148|21.66,78.80
Maevatanana|2434|-16.95,46.83
Conceição da Barra|574|-18.59,-39.73
Moothakunnam|369|10.19,76.20
Tepeaca|180|18.97,-97.90
Bakhchysaray|808|44.76,33.86
West Chicago|113|41.88,-88.20
Sestao|790|43.31,-3.01
Pathirappally|369|9.54,76.32
Oued Zenati|1504|36.32,7.16
Jászberény|1839|47.50,19.92
Tarui|708|35.37,136.53
Kuanchuan|72|34.17,105.54
Hamminkeln|317|51.73,6.59
Hadgāon|13|19.50,77.66
Malekān|230|37.14,46.10
Malkara|1149|40.89,26.90
Chandrapura|238|23.75,86.12
Allen Park|475|42.26,-83.21
Soroca|2435|48.16,28.28
Ilgın|228|38.28,31.91
San Rafael Abajo|810|9.83,-84.29
Rājaldesar|94|28.03,74.47
Madang|2436|-5.22,145.79
Sol’-Iletsk|531|51.16,54.99
Roșiorii de Vede|2222|44.12,24.98
Wilmette|113|42.07,-87.72
Jardim|122|-7.58,-39.28
Manduria|854|40.40,17.64
Imperial Beach|79|32.58,-117.11
Eibar|790|43.18,-2.47
Juquitiba|14|-23.93,-47.07
Muhorro|1090|0.92,30.75
Glen Cove|31|40.86,-73.63
Premià de Mar|182|41.49,2.37
Shalqar|592|47.83,59.62
Pachor|148|23.71,76.73
Syracuse|1107|41.09,-112.06
Cleckheaton|30|53.72,-1.71
Santa Rita de Cássia|111|-11.01,-44.52
Santiago de Tolú|924|9.52,-75.58
Sādri|94|25.19,73.45
Mīrānpur|102|29.29,77.95
Azhoor|369|8.64,76.80
Abasolo|197|20.45,-101.53
Maryland Heights|616|38.71,-90.43
Aïn Attig|186|33.89,-6.97
Orlová|917|49.85,18.43
Emmendingen|497|48.12,7.85
Tamansourt|323|31.75,-8.11
Nā’īn|204|32.86,53.09
Caldas da Rainha|1454|39.40,-9.14
Kullattūr|64|12.94,80.19
Mazhan|48|25.21,98.48
Khrestivka|354|48.15,38.36
Bulakamba|179|-6.87,108.96
Saint-Josse-ten-Noode|319|50.85,4.37
Mason City|1115|43.15,-93.20
Balussheri|369|11.45,75.83
Pulupandan|620|10.52,122.80
Cisterna di Latina|130|41.59,12.83
Saint-Constant|173|45.37,-73.57
Yamagata|708|35.48,136.77
Malargüe|1521|-35.48,-69.59
Kālānwāli|232|29.84,74.97
Akesalayi|75|37.17,79.69
Carlow|318|52.84,-6.93
Crofton|517|39.00,-76.69
Acari|43|-22.82,-43.34
Shakaskraal|87|-29.45,31.22
Krč|282|50.04,14.45
Huimanguillo|775|17.83,-93.39
Brodnica|821|53.26,19.40
Kadodara|45|21.16,72.96
Anderson|1379|34.50,-82.65
Paris 04 Hôtel-de-Ville|141|48.86,2.35
Eagle Mountain|1107|40.31,-112.01
Sŏnbong|1891|42.35,130.38
Unggi|1891|42.34,130.41
Jiasi|1|29.12,106.45
Boane|277|-26.04,32.33
Gaur|951|26.76,85.28
Chakapara|65|22.63,88.35
Nanminda|369|11.42,75.82
Mandirituba|156|-25.78,-49.33
Grimsby|103|43.20,-79.57
Parit Buntar|410|5.13,100.49
Payathonzu|2088|15.32,98.39
Puerto Boyacá|1255|5.98,-74.59
Quesada|2130|10.33,-84.43
Dieppe|1709|46.08,-64.69
Nokha|183|25.10,84.12
Castillejos|607|14.93,120.20
Svendborg|1224|55.06,10.61
K’ola Diba|627|12.42,37.33
Amba Giorgis|627|12.77,37.62
May Cadera|637|14.07,36.57
Kyaka II Refugee Camp|1090|0.37,31.11
Hendrina|747|-26.16,29.72
Ans|1160|50.66,5.52
Santo Antônio do Monte|110|-20.09,-45.29
Kayyerkan|299|69.38,87.74
Kattumannarkoil|64|11.28,79.56
Leandro N. Alem|868|-27.60,-55.32
Kalamb|13|19.04,73.96
Āndippatti|64|10.00,77.62
Vallauris|362|43.58,7.05
Siburan|707|1.37,110.40
Algemesí|382|39.19,-0.44
Winchester|644|39.19,-78.16
Nayoro|154|44.35,142.46
Liangshui|72|33.43,104.81
Corrente|363|-10.44,-45.16
Lindenhurst|31|40.69,-73.37
Lapão|111|-11.38,-41.83
Mueda|1049|-11.66,39.55
Santo Amaro da Imperatriz|456|-27.69,-48.78
Teyateyaneng|2256|-29.15,27.75
Taverny|141|49.03,2.22
Icatu|343|-2.78,-44.07
Arumuganeri|64|8.57,78.09
Zakopane|385|49.30,19.95
Elamanchili|177|17.55,82.86
Ubatã|111|-14.21,-39.53
Illkirch-Graffenstaden|930|48.53,7.72
Bady Bassitt|14|-20.92,-49.45
Krasnoural’sk|216|58.36,60.04
Badr Ḩunayn|247|23.78,38.79
La Teste-de-Buch|963|44.63,-1.15
Demak|179|-6.89,110.64
Sebeş|1916|45.96,23.57
Adichānallūr|369|8.88,76.72
Hayang|598|35.91,128.82
Grombalia|1585|36.60,10.50
Doboj|1092|44.73,18.09
Busselton|124|-33.65,115.35
Spanaway|399|47.10,-122.43
Ouro Sogui|2431|15.61,-13.32
Laitumkhrah|1374|25.57,91.90
Belmont|79|37.52,-122.28
Gulābpura|94|25.90,74.66
Redenção|122|-4.23,-38.73
Longton|30|52.98,-2.13
Bourzanga|1493|13.68,-1.55
Forquilhinha|456|-28.75,-49.47
Pāthardi|13|19.17,75.17
Blangwa|857|12.78,14.55
Overath|317|50.93,7.28
Akouda|1087|35.87,10.57
Mocajuba|215|-2.58,-49.51
Kouandé|737|6.40,2.07
Kundarkhi|102|28.68,78.79
Holbrook|31|40.81,-73.08
Kubang Semang|1065|5.40,100.46
Permatang Kuching|1065|5.46,100.38
Ukhrul|926|25.12,94.36
El Abadia|1760|36.27,1.69
Gadhinglaj|13|16.22,74.35
New London|1357|41.36,-72.10
Horten|1913|59.42,10.48
Kerkera|1219|36.93,6.59
Ipameri|208|-17.72,-48.16
Bilgrām|102|27.18,80.03
Boutilimitt|2437|17.55,-14.70
Ali|18|28.52,77.31
Kupyansk|231|49.71,37.62
Conception Bay South|1565|47.50,-53.00
Simen|72|34.62,105.01
Jāfarābād|45|20.87,71.37
Bidhūna|102|26.80,79.51
Bhelai|315|22.31,82.61
Paso Robles|79|35.63,-120.69
Ayakudi|64|10.45,77.55
Xiaomian|1|30.12,106.53
Tualatin|467|45.38,-122.76
Nikolayevsk-on-Amure|494|53.15,140.72
Vicência|187|-7.66,-35.33
Zhongshan|72|34.94,105.88
Leimen|497|49.35,8.69
Vettanād|369|8.61,76.94
São Joaquim|456|-28.29,-49.93
Yong Peng|367|2.01,103.07
Buzhake|75|37.07,79.80
Moyotzingo|180|19.25,-98.40
Wamba|1463|8.94,8.60
Circasia|870|4.62,-75.64
Novelda|382|38.38,-0.77
Njombé|239|4.58,9.66
Viñales|1204|22.62,-83.71
Quibala|1134|-10.73,14.98
Balneário Piçarras|456|-26.76,-48.67
Fleming Island|322|30.09,-81.72
Āsandh|232|29.52,76.61
Betioky|1233|-23.72,44.38
San Giovanni Rotondo|854|41.71,15.73
Baynjiwayn|361|35.62,45.95
Rathenow|1212|52.61,12.34
Panglong|1200|24.10,98.31
Sikonge|862|-5.63,32.77
Nové Město|282|50.08,14.42
Perumpāvūr|369|10.12,76.48
Jiangxi|72|34.00,105.20
Palmar de Varela|271|10.74,-74.75
La Tebaida|870|4.45,-75.79
Chanpatia|183|26.94,84.54
Tanguiéta|2028|10.62,1.27
Winona|697|44.05,-91.64
Alfornelos|579|38.76,-9.21
Petershagen|317|52.38,8.97
Agua Caliente|79|38.32,-122.49
Afzalpur|33|17.20,76.36
Katsuyama|970|36.06,136.50
Long Thành|254|10.79,106.95
Épernay|930|49.04,3.96
Villagrán|197|20.51,-101.00
Zomin Shaharchasi|1230|39.96,68.40
Paciran|95|-6.88,112.38
Shalkar|893|48.03,48.90
Ndélé|2438|8.41,20.65
Laï|1741|9.40,16.30
Asino|525|57.00,86.16
Santa Uxía de Ribeira|887|42.55,-8.99
Labytnangi|1569|66.66,66.42
Gobindpur|238|22.63,86.07
Thomasville|347|35.88,-80.08
Capitán Bermúdez|337|-32.82,-60.72
Kayonza|1619|-1.95,30.52
Hıdırbey|714|36.21,36.13
Casselberry|322|28.68,-81.33
Tikkotti|369|11.48,75.62
Zaliohouan|682|6.80,-6.24
Puchuan|48|24.70,98.57
Ondangwa|2187|-17.91,15.98
Manari|187|-8.96,-37.63
Jarash|2439|32.28,35.90
Wangen|497|47.69,9.83
Gingee|64|12.25,79.42
La Peca|2368|-5.61,-78.44
Haverhill|30|52.08,0.44
Malinyi|623|-8.93,36.13
Rāver|13|21.25,76.04
Aso|420|32.94,131.08
Kekem|748|5.16,10.02
Yigai'erqi|75|38.34,77.47
Babat|95|-7.11,112.16
Catarroja|382|39.40,-0.40
Märsta|210|59.62,17.85
Kobylisy|282|50.12,14.45
Brilon|317|51.39,8.57
Villiers-le-Bel|141|49.01,2.40
Zuitai|72|33.33,105.60
Vichy|572|46.13,3.43
Alaca|950|40.17,34.84
Landsberg am Lech|213|48.05,10.88
Eureka|79|40.80,-124.16
Cầu Diễn|34|21.04,105.77
Bāgepalli|33|13.78,77.80
Kotdwāra|571|29.75,78.52
Alexânia|208|-16.08,-48.51
Chiriguaná|601|9.36,-73.60
East Saint Louis|113|38.62,-90.15
Garden City|719|37.97,-100.87
Ibotirama|111|-12.19,-43.22
Alton|113|38.89,-90.18
Milton|466|42.25,-71.07
Payakaraopeta|177|17.37,82.57
Dedovsk|1027|55.87,37.12
Huatugou|120|38.26,90.87
Hala'ib|1131|22.22,36.65
Ibnat|627|12.13,38.05
Bhawanipur|183|26.45,87.03
‘Anah|1079|34.37,41.98
Vohipaho|2215|-23.55,47.50
Miandrarivo|973|-19.43,46.75
Taupo|1191|-38.68,176.08
Jaglot|976|35.69,74.62
Bayt Ḩanīnā|1300|31.83,35.23
Smederevska Palanka|253|44.37,20.96
Dhamas|1823|3.15,41.34
Zeya|1071|53.74,127.26
Nova Soure|111|-11.23,-38.48
Maghull|30|53.52,-2.94
Elamkunnapuzha|369|10.03,76.22
Cyato|1256|-2.39,29.19
University Park|322|25.75,-80.37
Ettumanoor|369|9.67,76.57
Rapallo|519|44.35,9.23
Kérouané|1089|9.27,-9.02
Caririaçu|122|-7.04,-39.28
Biłgoraj|809|50.54,22.72
Tara|281|56.90,74.37
Mapalo|453|-12.94,28.67
Auburn|31|42.93,-76.57
Tawakule|75|37.76,80.22
Raseborg|460|59.98,23.44
Água Preta|187|-8.71,-35.53
Lātehār|238|23.74,84.50
Kotovo|321|50.32,44.81
Chengam|64|12.31,78.79
Williston|1518|48.15,-103.62
Ar Rudayyif|1649|34.38,8.16
Novo Cruzeiro|110|-17.47,-41.88
São Sebastião da Boa Vista|215|-1.71,-49.53
Paramus|914|40.94,-74.08
Back Mountain|198|41.34,-76.00
Bukuya|185|0.68,31.82
Mundo Novo|111|-11.86,-40.47
Qinglian|1|31.19,109.24
West Milford|914|41.13,-74.37
Borşa|1572|47.66,24.66
Iguaí|111|-14.76,-40.09
Ternivka|329|48.53,36.07
Chancay|1214|-11.57,-77.27
Thuwal|63|22.28,39.11
Las Breñas|891|-27.09,-61.08
Az Zarqā|867|31.21,31.64
Potrerillos|392|15.23,-87.96
Pucón|1034|-39.28,-71.95
Siavonga|1235|-16.54,28.71
Shovot|1368|41.66,60.29
Nūr|985|36.57,52.02
Jeffersontown|490|38.19,-85.56
Şāmitah|1058|16.60,42.94
São Bernardo|343|-3.36,-42.42
Aţfīḩ|71|29.41,31.25
Kumārapuram|369|9.27,76.43
Semīrom|204|31.42,51.57
Albania|1201|11.16,-72.59
Sungai Besar|380|3.67,100.99
Iba|607|15.33,119.98
Boysun|1220|38.21,67.21
Şafāshahr|260|30.61,53.20
Sinkassé|1981|11.10,0.01
Verden|580|52.92,9.24
Komló|1366|46.19,18.26
Dubrovnik|2440|42.64,18.11
Garden City|475|42.33,-83.33
Qā’emīyeh|260|29.85,51.59
Horn Lake|1332|34.96,-90.03
Stoughton|466|42.13,-71.10
Easton|198|40.69,-75.22
Margherita|334|27.28,95.67
Baraúna|358|-5.08,-37.62
Lerum|500|57.77,12.27
Freeport|2143|26.53,-78.70
Traralgon|53|-38.20,146.54
Kulasēkarapuram|369|9.09,76.53
Chawinda|11|32.34,74.71
Genda|20|23.83,90.26
Parral|1171|-36.14,-71.83
Sankt Wendel|1217|49.47,7.17
Kara-Kul’|1489|41.63,72.67
Deder|638|9.31,41.44
Weidian|72|35.10,105.57
Aldridge|30|52.61,-1.92
Prairieville|760|30.30,-90.97
Sāmba|229|32.56,75.12
Niscemi|471|37.15,14.39
Al-Quṭaynah|797|14.73,32.27
Dix Hills|31|40.80,-73.34
San Giuseppe Vesuviano|349|40.84,14.50
Buzen|194|33.61,131.13
Zambezi|875|-13.54,23.10
Douglas|1076|51.87,-8.44
Pirthīpur|148|25.21,78.75
Takada|708|35.30,136.57
Vepagunta|177|17.78,83.22
Dushi|1|29.15,106.53
Hiragi|689|34.27,134.13
Atotonilco el Alto|219|20.55,-102.51
Sannois|141|48.97,2.25
Rösrath|317|50.90,7.18
Stabat|119|3.73,98.45
Piešťany|1932|48.59,17.83
Boscoreale|349|40.77,14.48
Gladstone|616|39.20,-94.55
La Joya|160|32.44,-117.00
Feidh el Botma|960|34.50,3.77
Nocchād|369|11.53,75.75
Paete|345|14.36,121.48
Taungup|1228|18.86,94.24
MacPherson|52|1.33,103.88
Muñiz|514|-34.56,-58.71
Canindé de São Francisco|455|-9.66,-37.79
Okahandja|2345|-21.98,16.90
Cutler Ridge|322|25.58,-80.35
Stalybridge|30|53.48,-2.06
Vadipatti|64|10.08,77.96
Shuikou|67|25.91,109.31
Driyorejo|95|-7.37,112.62
Misantla|670|19.93,-96.85
Bulqizë|2441|41.49,20.22
Culemborg|1238|51.95,5.23
Reserva|156|-24.65,-50.85
Imbé|217|-29.98,-50.13
Shenkottai|64|8.98,77.25
Bafoulabé|1180|13.81,-10.83
Baro|676|8.62,6.42
‘Āmūdā|678|37.10,40.93
Mūţ|1735|25.49,28.98
Edacchēri|369|11.68,75.62
Independence|490|38.94,-84.54
Nkambe|683|6.63,10.67
Lübbecke|317|52.31,8.61
Chinguar|773|-12.56,16.34
Triggiano|854|41.07,16.93
La Unión|2442|13.34,-87.84
Banmankhi|183|25.89,87.19
La Iguala|2260|14.62,-88.47
Catanauan|345|13.59,122.32
Uchkuduk|919|41.05,62.78
Bolton|103|43.88,-79.74
Srīnivāspur|33|13.34,78.21
Sayula|219|19.88,-103.60
Ilha Solteira|14|-20.43,-51.34
Mühlacker|497|48.95,8.84
Rocha|2443|-34.48,-54.33
Bor|2444|6.21,31.56
Watertown|31|43.97,-75.91
Salou|182|41.08,1.14
Naqādah|630|25.90,32.72
Görogly|1156|41.65,59.92
Santa Helena|156|-24.86,-54.33
Qarah Ẕīā’ od Dīn|523|38.89,45.03
Samokov|2445|42.34,23.56
Pedro Betancourt|1361|22.73,-81.29
Gonesse|141|48.99,2.45
Chāndur|13|19.73,79.17
Arida|745|34.08,135.12
Urachiche|1133|10.16,-69.01
Mahina|1180|13.90,-10.10
Indāpur|13|18.30,73.25
Varappuzha|369|10.08,76.27
Wooster|346|40.81,-81.94
Camaiore|756|43.94,10.30
Tha Muang|1767|13.96,99.64
Fontana|891|-27.42,-59.04
Goianinha|358|-6.27,-35.21
San Jose|860|10.18,125.57
Achern|497|48.63,8.08
Quảng Phú|663|12.82,108.08
Katha|787|24.18,96.34
Hartbeespoort|746|-25.73,27.87
Bessemer|1110|33.40,-86.95
Kemrī|102|28.81,79.20
Merrimack|1566|42.87,-71.49
Mtinko|1050|-4.55,34.85
Babaeski|1672|41.43,27.10
Alattūr|369|10.65,76.53
Gamboma|2446|-1.88,15.86
Ash Shaykh Zuwayd|1166|31.22,34.11
Mananjary|2269|-21.23,48.34
Vera Cruz|217|-29.72,-52.50
Muntok|1068|-2.07,105.16
Lemon Grove|79|32.74,-117.03
Bela|183|25.56,84.43
Monfalcone|1140|45.80,13.53
Krishnāpuram|369|9.15,76.52
Goseong|316|34.98,128.32
Brasiléia|687|-11.02,-68.75
Kyrenia|2447|35.34,33.32
Kartārpur|191|31.44,75.50
Kalat|201|29.03,66.59
Marabella|2000|10.31,-61.45
Gwanda|1972|-20.94,29.01
La Mesa|465|5.27,-73.92
Māmidālapādu|177|15.85,78.01
Karhal|102|27.00,78.94
Coração de Maria|111|-12.23,-38.75
Vigneux-sur-Seine|141|48.70,2.41
Cavaillon|362|43.83,5.04
Kpozoun|1523|7.23,2.21
Lar|102|26.20,83.97
Pitangui|110|-19.68,-44.89
Albano Laziale|130|41.73,12.66
Grodzisk Mazowiecki|178|52.10,20.63
Ath|1160|50.63,3.78
Kūdligi|33|14.90,76.39
Kankakee|113|41.12,-87.86
Praktiseer|940|-24.58,30.32
Rambouillet|141|48.64,1.83
Ružomberok|1755|49.07,19.31
Sacramento|110|-19.87,-47.44
Birine|960|35.63,3.23
Montebelluna|978|45.78,12.05
Wethersfield|1357|41.71,-72.65
Bristol|441|36.60,-82.19
Highbury|30|51.55,-0.10
Pineda de Mar|182|41.63,2.69
Hualmay|1214|-11.10,-77.61
McHenry|113|42.33,-88.27
Benicarló|382|40.42,0.43
Cherbourg|1210|49.64,-1.62
Holubivka|716|48.64,38.64
Alīganj|102|27.49,79.17
Strausberg|1212|52.58,13.89
Armentières|1029|50.69,2.88
Villarrobledo|1252|39.27,-2.60
Apan|981|19.71,-98.45
Stantsiya Novyy Afon|1899|43.08,40.84
Fukuechō|702|32.70,128.85
Al Wajh|452|26.23,36.46
Guabo|898|-3.24,-79.83
Sibi|1439|12.38,-8.34
Baloda Bāzār|315|21.66,82.16
Francisco I. Madero|421|25.77,-103.27
Manihāri|183|25.34,87.62
Saugus|466|42.46,-71.01
Sé|2132|6.51,1.83
Kottur|64|10.54,76.98
Ron Phibun|1608|8.18,99.85
Propriá|455|-10.21,-36.84
Makubetsu|154|45.37,141.82
Kara Suu|835|40.70,72.87
Dar Chioukh|960|34.90,3.49
Magdalena de Kino|388|30.63,-110.96
Gubakha|326|58.84,57.55
Stevens Point|534|44.52,-89.57
Faizpur|13|21.17,75.86
Cartago|2236|9.86,-83.92
West Linn|467|45.37,-122.61
Okuta|302|9.22,3.20
Lunel|582|43.68,4.14
Cobija|2448|-11.03,-68.77
Nova Esperança|156|-23.18,-52.20
Weiterstadt|469|49.90,8.59
Shuanglu|1|29.49,105.76
Cayambe|104|0.04,-78.15
Superior|534|46.72,-92.10
Cuilo|1009|-8.24,19.53
Dalfsen|1333|52.51,6.26
Mukai-awagasaki|626|36.63,136.64
Chiavari|519|44.32,9.32
Akyurt|84|40.14,33.09
Supía|662|5.45,-75.65
Kulp|166|38.50,41.01
Birnin Kudu|1163|11.45,9.48
Pavlovsk|306|50.45,40.12
Ceeldheer|1507|3.85,47.18
Trípoli|2031|37.51,22.38
Okha|1167|53.59,142.95
Diourou|1135|13.69,-5.83
Sidi Akkacha|1234|36.46,1.30
Manāsa|148|24.48,75.14
Agía Varvára|457|37.99,23.66
Remseck am Neckar|497|48.87,9.27
Teapa|775|17.56,-92.95
Gibraltar|2449|36.14,-5.35
Cachan|141|48.80,2.34
Fujikawaguchiko|1196|35.49,138.69
Barogo|2301|12.55,-0.97
Echemmaia Est|323|32.08,-8.62
Sankarapatti|64|10.05,78.75
Mevasseret Tsiyyon|331|31.80,35.15
Veranópolis|217|-28.94,-51.55
Mutukula|1369|-1.00,31.41
Maramba|725|-5.05,38.62
Cueto|838|20.65,-75.93
Shofirkon Shahri|919|40.12,64.50
Gravina di Catania|471|37.56,15.06
Nacimiento|1078|-37.50,-72.67
East Grinstead|30|51.12,-0.01
Le Grand-Quevilly|1210|49.40,1.05
Gose|755|34.45,135.73
Oulad Barhil|436|30.64,-8.47
Bongao|252|5.03,119.77
Níjar|444|36.97,-2.21
Hennaya|1249|34.95,-1.37
Azazga|1590|36.74,4.37
Songadh|45|21.17,73.56
Greenville|131|33.14,-96.11
Pauri|571|30.15,78.78
Tosayamadachō-nakano|817|33.60,133.68
Shāhganj|102|26.05,82.68
Magna|1107|40.71,-112.10
Ocho Rios|2450|18.41,-77.10
Sooretama|574|-19.20,-40.10
Jaguarão|217|-32.57,-53.38
Waka|1887|7.07,37.17
Gurbetē|627|11.36,36.95
Filakit|627|11.67,38.80
Río de Teapa|775|17.77,-92.90
Las Pintitas|219|20.56,-103.30
Wyszków|178|52.59,21.46
Mesagne|854|40.56,17.81
Dhrol|45|22.57,70.42
Batavia|113|41.85,-88.31
Salor|1194|41.38,69.35
Bielsk Podlaski|884|52.77,23.19
Danvers|466|42.58,-70.93
Pallippatti|64|11.94,78.40
Buy|925|58.48,41.54
Boisbriand|173|45.62,-73.83
São Martinho|1588|32.64,-16.94
Shoreview|697|45.08,-93.15
Paradise|79|39.76,-121.62
Fremont|606|41.43,-96.50
Smithtown|31|40.86,-73.20
Changsu|479|35.65,127.52
Pearl|1332|32.27,-90.13
Abbeville|1029|50.11,1.84
Dafengdong|67|26.71,107.81
Bandiagara|1208|14.35,-3.61
El Monte|60|-33.68,-70.98
Barwāh|148|22.25,76.04
Santa Catalina|333|9.33,122.86
Câmpia Turzii|903|46.55,23.88
Rumoi|154|43.93,141.64
Gao|1302|11.65,-2.18
Avondale|203|-36.88,174.70
Nantuo|1|29.86,107.53
Tsaratanana|2434|-16.80,47.65
Ventersdorp|746|-26.31,26.82
Estcourt|87|-29.01,29.87
Flint|752|53.24,-3.13
Ségbana|1909|10.93,3.69
Mansfield City|1357|41.77,-72.23
Al Wakrah|2451|25.17,51.60
Lebrija|444|36.92,-6.08
Neckarsulm|497|49.19,9.23
Luboń|559|52.35,16.89
Canidelo|994|41.12,-8.65
Rēzekne|2452|56.51,27.34
Planalto|111|-14.67,-40.47
Jonava|897|55.08,24.28
Mauganj|148|24.67,81.87
Mercerville-Hamilton Square|914|40.23,-74.67
Caravaca|621|38.11,-1.86
Newton Aycliffe|30|54.62,-1.57
Tayu|179|-6.54,111.05
Bablāi|232|30.36,76.88
Terdāl|33|16.49,75.05
Nādbai|94|27.22,77.20
Kapellen|563|51.31,4.44
North Creek|399|47.82,-122.18
El Amria|1845|35.52,-1.02
Lauf an der Pegnitz|213|49.51,11.28
Sant Andreu de la Barca|182|41.45,1.97
Sprockhövel|317|51.35,7.24
Marneuli|1456|41.49,44.80
Esquina|793|-30.01,-59.53
Cinco Saltos|1647|-38.82,-68.06
Dougabougou|1135|13.82,-6.12
Carbondale|113|37.73,-89.22
Kallidaikurichi|64|8.69,77.47
Dibba Al-Hisn|1513|25.62,56.27
Daud Khel|11|32.88,71.57
Westport|1357|41.14,-73.36
Mitha Tiwana|11|32.25,72.11
La Garenne-Colombes|141|48.90,2.25
Dellys|1999|36.92,3.91
Namapa-erati|404|-13.71,39.83
Badagry|7|6.42,2.88
Zaltbommel|1238|51.81,5.24
Izegem|563|50.91,3.21
Ashton in Makerfield|30|53.48,-2.65
Kakunyu|1369|-1.01,30.94
Espelkamp|317|52.38,8.62
Kahone|881|14.16,-16.04
Lundu|707|1.67,109.85
Liwá|1396|24.53,56.56
Universidade Rural|43|-22.77,-43.69
Kaisarianí|457|37.96,23.77
Bombo|185|0.57,32.52
Montigny-lès-Metz|930|49.10,6.15
San Miniato Basso|756|43.69,10.84
Parabiago|235|45.56,8.95
Iwŏn-ŭp|536|40.32,128.66
Taloda|13|21.56,74.21
Ad Dujayl|1247|33.85,44.23
Metallostroy|55|59.80,30.55
Papeete|2398|-17.53,-149.57
Portishead|30|51.48,-2.77
Bir Jdid|82|33.37,-7.99
Chacarita|2298|9.98,-84.78
Yuanyang|72|34.79,104.78
Poldokhtar|824|33.15,47.71
Matoury|1944|4.85,-52.32
Lei Tung|1315|22.24,114.16
Murugampālaiyam|64|11.08,77.32
Tougan|1921|13.07,-3.07
Kuoyiqi|75|37.35,79.72
Sapouy|1302|11.55,-1.77
Bāgh-e Malek|378|31.52,49.89
Báigōng Jiēdào|1|30.29,108.03
Yalgo|1493|12.93,-0.85
Aplahoué|2209|6.93,1.68
Bingen am Rhein|1080|49.97,7.90
Medina|346|41.14,-81.86
Bay Shore|31|40.73,-73.25
Kahului|780|20.89,-156.47
Elói Mendes|110|-21.61,-45.57
Rawson|1390|-43.30,-65.11
Zhuyang|1|29.06,105.94
Balakliya|231|49.46,36.84
Bi’r al ‘Abd|1166|31.02,33.01
Alingsås|500|57.93,12.53
Mon|1413|26.74,95.06
Kheri|102|27.90,80.80
Canarana|111|-11.68,-41.77
Leisure City|322|25.50,-80.43
Onyar|75|43.85,81.78
Bilsi|102|28.13,78.91
Erzin|714|36.95,36.20
Vernon Hills|113|42.22,-87.98
Moutsamoudou|2453|-12.17,44.40
Al Mālikīyah|678|37.18,42.14
Kebili|2327|33.70,8.97
Hazro City|11|33.91,72.49
Durleşti|482|47.02,28.76
Oktyabr’sk|283|53.17,48.70
Dar el Haj Taïeb|918|34.78,10.74
Batalha|363|-4.03,-42.08
Xialu|1|29.94,108.08
Bambesi|1855|9.75,34.73
Āt’aye|627|10.35,39.94
La Unión|1422|-40.29,-73.08
Comiso|471|36.95,14.61
Miyawaka|194|33.72,130.64
Ngunut|95|-8.11,112.02
Fray Bentos|2454|-33.12,-58.31
Zionsville|360|39.95,-86.26
Basi|191|30.59,76.84
Āyanchēri|369|11.63,75.67
Sanchez-Mira|1274|18.56,121.23
Wiehl|317|50.95,7.55
Guaiúba|122|-4.04,-38.64
Ayorou|2218|14.73,0.92
Kottūru|33|14.82,76.22
Anjad|148|22.04,75.06
Norco|79|33.93,-117.55
Isla|670|18.03,-95.53
Chinnalapatti|64|10.28,77.92
Narasannapeta|177|18.41,84.04
Wasco|79|35.59,-119.34
Al ‘Awwāmīyah|259|26.59,49.98
Wah Fu|1315|22.25,114.14
Saikai|702|32.98,129.68
Colomadu|179|-7.53,110.75
Ongallur-II|369|10.79,76.22
Kokopo|2455|-4.34,152.27
Pereiaslav|1130|50.07,31.45
Mount Pleasant|534|42.70,-87.86
Nagarote|1370|12.27,-86.56
Piri|468|-8.53,14.44
Quinze-Vingts|141|48.85,2.37
Fortuna Foothills|188|32.66,-114.41
Rheinbach|317|50.63,6.95
Laranjal Paulista|14|-23.05,-47.84
Tirmitine|1590|36.65,3.98
Westhoughton|30|53.55,-2.52
Reforma|503|17.86,-93.15
Semiluki|306|51.68,39.03
Haqqulobod|430|40.92,72.12
Gediz|1211|38.99,29.39
Mendi|2456|-6.15,143.66
Telerghma|1925|36.12,6.35
Ariguaní|601|10.25,-74.00
Lago Sul|137|-15.85,-47.88
Tierralta|599|8.17,-76.06
Wanaraja|114|-7.17,107.98
Aklera|94|24.41,76.57
Mirganj|183|26.37,84.33
Kūdlu|369|12.53,74.98
Barberton|346|41.01,-81.61
Kināna|1004|14.04,33.17
Fleetwood|30|53.93,-3.01
Kunisaki|614|33.55,131.73
Puerto Colombia|271|10.99,-74.95
Tamboril|122|-4.83,-40.32
Kingsville|131|27.52,-97.86
Tekkalakote|33|15.53,76.88
Sangzhe|1|29.28,108.40
Statesville|347|35.78,-80.89
Douglas|2457|54.15,-4.48
Plainview|31|40.78,-73.47
Laurel|517|39.10,-76.85
Igarapava|14|-20.04,-47.75
Astorga|156|-23.23,-51.67
Diawala|655|10.11,-5.47
Água Boa|495|-14.05,-52.16
Frome|30|51.23,-2.32
Berber|1556|18.02,33.98
Carrollton|584|33.58,-85.08
Rizal|607|15.71,121.11
Çan|1372|40.03,27.05
Felana|638|9.46,42.18
Iradan|2328|40.27,72.10
Susaki|817|33.39,133.29
Sintra|579|38.48,-9.39
Mungaoli|148|24.41,78.10
Ōno-hara|274|34.28,132.27
Ixtaczoquitlán|670|18.85,-97.06
Eboli|349|40.62,15.06
Arlon|1160|49.68,5.82
Congleton|30|53.16,-2.21
Fedj M’Zala|1925|36.41,5.94
Budhlāda|191|29.93,75.56
Weinstadt-Endersbach|497|48.81,9.36
Diaoubé|1597|12.92,-14.17
Welahan|179|-6.80,110.72
Romano Banco|235|45.42,9.11
Matsubase|420|32.65,130.67
Marolambo|795|-20.05,48.12
Anuppānadi|64|9.90,78.14
Rugeley|30|52.76,-1.94
Encrucijada|1002|22.62,-79.86
Altınşehir|890|37.74,38.23
Fukagawa|154|43.71,142.04
South Pasadena|79|34.12,-118.15
Devonport|990|-41.18,146.35
Shituo|1|29.72,107.14
Bou Tlelis|390|35.57,-0.90
Bank Colony|20|23.84,90.25
Kaouara|655|10.09,-5.19
Maâtkas|1590|36.60,3.98
Innoshima|274|34.28,133.18
Reengus|94|27.36,75.57
Ogwashi-Uku|348|6.18,6.52
Schmallenberg|317|51.15,8.29
Sutrāpāra|45|20.84,70.48
Magugu|1876|-4.02,35.77
Bandar Sri Sendayan|750|2.67,101.87
Hennigsdorf|1212|52.64,13.20
Camden Town|30|51.54,-0.14
Santiago Papasquiaro|578|25.04,-105.42
Apaseo el Grande|197|20.55,-100.69
Encontrados|174|9.06,-72.23
Maravilha|456|-26.76,-53.17
Four Corners|322|28.33,-81.65
Craíbas|311|-9.62,-36.77
Aksu|1063|42.42,69.83
Itapuranga|208|-15.56,-49.95
Ban Talat Bueng|1098|13.07,101.00
South Laurel|517|39.07,-76.85
Garrafão do Norte|215|-1.93,-47.05
Guépaouo|927|6.47,-5.71
Tōno|892|39.32,141.53
Malazgirt|1742|39.15,42.54
Kodoli|13|17.67,74.03
Campos Gerais|110|-21.23,-45.76
Lubalo|1009|-9.15,19.28
Asheboro|347|35.71,-79.81
Dimbaza|305|-32.83,27.22
Baden|2084|48.01,16.23
Camanducaia|110|-22.76,-46.14
Bokoro|2234|12.38,17.06
Al ‘Idwah|911|28.70,30.77
Phulera|94|26.87,75.24
São José da Lapa|110|-19.70,-43.96
Rosario de Lerma|573|-24.99,-65.58
Tralee|1076|52.27,-9.70
Ḑamad|1058|17.10,42.78
Buenaventura Lakes|322|28.34,-81.35
Chellalat el Adhaouara|1365|35.94,3.42
Mahates|344|10.23,-75.19
Matundasi|554|-8.45,33.28
Vanves|141|48.82,2.29
Colón|514|-33.90,-61.10
Ciudad de Allende|288|25.28,-100.02
Clinton|1115|41.84,-90.19
Zevenaar|1238|51.93,6.07
Tianwei|35|23.89,120.52
Alagoa Grande|383|-7.04,-35.63
El Hadjar|800|36.80,7.74
Mount Pleasant|475|43.60,-84.77
Dardoq|414|40.82,72.83
Temse|563|51.13,4.21
El Kseur|1244|36.68,4.86
Bishop Auckland|30|54.66,-1.68
San Juan|810|9.96,-84.08
Novo Aripuanã|135|-5.12,-60.38
Mashiko|577|36.47,140.10
Sungai Udang|520|2.27,102.14
Szczytno|1267|53.56,20.99
Costa Rica|351|-18.54,-53.13
Yabayo|729|5.94,-6.60
Vernon|1210|49.09,1.46
Conde|111|-11.81,-37.61
Renigunta|177|13.65,79.51
Piracaia|14|-23.05,-46.36
Basi|94|26.83,76.05
Twentynine Palms|79|34.14,-116.05
Old Harbour|1367|17.94,-77.11
Garmisch-Partenkirchen|213|47.49,11.10
Al Fūlah|1702|11.73,28.36
El Zulia|401|7.93,-72.60
Zouma|1|30.57,108.44
Khoni|13|19.32,73.06
Vileyka|1420|54.49,26.91
Ocoyoacac|189|19.27,-99.46
Areraj|183|26.55,84.68
Muttanampālaiyam|64|11.08,77.40
Oulad Ayad|1114|32.20,-6.80
Guadalupe|810|9.95,-84.06
Huntley|113|42.17,-88.43
Lawas|707|4.86,115.41
Arenillas|898|-3.55,-80.07
Northolt|30|51.55,-0.37
Saaxo|1947|6.77,46.80
Ishqoshim|2387|36.72,71.61
Didim|1289|37.38,27.26
Poytug‘|414|40.90,72.24
Junnar|13|19.21,73.88
São João dos Patos|343|-6.50,-43.70
Mehsi|183|26.36,85.09
Edavai|369|8.76,76.69
Zawyat an Nwaçer|82|33.38,-7.62
Mangaldai|334|26.44,92.03
Taman OUG|223|3.07,101.68
Montreux|1401|46.43,6.91
Carmen de Patagones|514|-40.80,-62.98
Melgar|562|4.20,-74.64
Oisterwijk|1038|51.58,5.19
Naduvannūr|369|11.49,75.78
Harelbeke|563|50.85,3.31
Kluczbork|1458|50.97,18.22
Xenia|346|39.68,-83.93
Garbagnate Milanese|235|45.57,9.08
Paço de Arcos|579|38.70,-9.29
Maracanã|215|-0.77,-47.45
Kamo|393|37.66,139.04
Wałcz|720|53.28,16.47
Marín|887|42.39,-8.70
Reisterstown|517|39.47,-76.83
Leiderdorp|364|52.16,4.53
Villa Nueva|143|-32.43,-63.25
Ankazoabo|1233|-22.28,44.52
Encruzilhada do Sul|217|-30.54,-52.52
Hmaw Bi|657|16.64,97.62
Kokologo|1302|12.19,-1.88
Novi Ligure|372|44.76,8.79
Falconara Marittima|1688|43.63,13.40
Gressier|264|18.54,-72.53
Krishnarājpet|33|12.67,76.49
Tirāwari|232|29.80,76.93
Kubinka|1027|55.58,36.70
Si Satchanalai|2230|17.52,99.76
Santo António|1588|32.66,-16.93
São Mamede de Infesta|994|41.19,-8.61
Hayashino|427|35.00,134.15
Telabastagan|607|15.12,120.61
Murici|311|-9.31,-35.94
Mannachanallur|64|10.91,78.70
Periyanayakkanpalaiyam|64|11.15,76.95
Kālol|45|22.61,73.46
Kuttikkāttūr|369|11.26,75.88
Savigny-le-Temple|141|48.57,2.58
Longchi|27|36.95,119.33
Dano|2159|11.15,-3.06
Or Akiva|908|32.51,34.92
Jaynagar Majilpur|65|22.18,88.42
Sagara|396|34.69,138.20
Kailāras|148|26.30,77.62
Shaykh Miskīn|1630|32.83,36.16
Wuma|1|30.85,109.38
Giussano|235|45.70,9.21
Alice Springs|1398|-23.70,133.88
Herentals|563|51.18,4.83
Hammam Bou Hadjar|1845|35.38,-0.97
Vrbas|1108|45.57,19.64
Kaltan|537|53.53,87.28
Siyazan|2458|41.08,49.12
Milagres|122|-7.31,-38.95
La Virginia|625|4.90,-75.88
Ozëry|1027|54.86,38.55
Nev’yansk|216|57.49,60.21
Central 14th Street / Spring Road|440|38.94,-77.03
Chīpurupalle|177|18.31,83.57
Green|346|40.95,-81.48
Brawley|79|32.98,-115.53
Scandiano|721|44.60,10.70
Delitzsch|530|51.53,12.34
Miguel Calmon|111|-11.43,-40.59
Iringal|369|11.56,75.62
Sham Tseng|840|22.37,114.05
Dunga Bunga|11|29.75,73.24
Jamjodhpur|45|21.90,70.04
Yukon|446|35.51,-97.76
Treinta y Tres|2459|-33.23,-54.39
Nordenham|580|53.50,8.49
Lepe|444|37.25,-7.20
Chumukedima|1413|25.82,93.78
La Oliva|739|28.61,-13.93
Thodiyoor|369|9.08,76.58
Sofiivska Borschahivka|1130|50.41,30.36
Ellendale|441|35.23,-89.83
Ginan|708|35.39,136.78
Linxi|85|43.52,118.03
Dole|1305|47.09,5.49
Nalhāti|65|24.30,87.83
Jāmul|315|21.25,81.40
Aserrí|810|9.86,-84.09
Rhyl|752|53.32,-3.49
Kāladi|369|10.82,76.01
Shimo-furano|154|43.35,142.38
Luotang|72|33.07,105.26
Tōyō|23|35.67,139.81
Villeneuve-sur-Lot|963|44.41,0.70
Catandica|681|-18.06,33.17
Allerød|285|55.87,12.36
Forest Hills|475|42.96,-85.49
Santa Isabel do Rio Negro|135|-0.41,-65.02
Mégrine|439|36.77,10.24
Muhamma|369|9.61,76.36
Qo‘rg‘ontepa|414|40.73,72.76
Cumanacoa|705|10.25,-63.92
Formosa do Rio Preto|111|-11.05,-45.19
Semboku|863|39.71,140.75
Ponmundam|369|10.95,75.95
Mulamthuruthy|369|9.90,76.39
Gokarna|33|14.55,74.32
Canarana|495|-13.55,-52.27
Ureshinomachi-shimojuku|1048|33.11,130.00
Hertford|30|51.80,-0.08
Ganguwa|232|29.11,75.70
Raisio|1132|60.49,22.17
Koregaon|13|18.65,74.06
Kāndla|45|23.03,70.22
Świecie|821|53.41,18.45
Lafayette|79|37.89,-122.12
Krasnoarmeysk|374|51.02,45.70
Artvin|2460|41.18,41.82
Maao|620|10.49,122.99
Almassora|382|39.95,-0.06
Ramsey|697|45.26,-93.45
Fokino|502|42.97,132.41
Güroymak|1819|38.58,42.02
Amizour|1244|36.64,4.90
Suitland|517|38.85,-76.92
Neapoli|850|40.65,22.94
Sokoni|2461|-6.43,39.55
Suşehri|968|40.16,38.08
Huolu|1|29.39,107.87
Erannoli|369|11.77,75.52
Terlizzi|854|41.13,16.55
Acatzingo|180|18.98,-97.78
Tha Kham|1429|9.11,99.23
Shahrak-e Ţāleqānī|378|30.84,50.20
Maksenyit|627|12.38,37.55
Kārkala|33|13.21,74.99
Severobaykal’sk|763|55.64,109.33
New Lenox|113|41.51,-87.97
Marco|122|-3.12,-40.15
Madison|1332|32.46,-90.12
Neenah|534|44.19,-88.46
Dārwha|13|20.31,77.77
Alvin|131|29.42,-95.24
Vaudreuil-Dorion|173|45.40,-74.03
Břeclav|706|48.76,16.88
Chhota Udepur|45|22.30,74.02
Les Ulis|141|48.68,2.17
Tōin|869|35.09,136.60
Teluk Dalam|119|0.57,97.80
Marseille 02|362|43.30,5.37
Bečej|1108|45.62,20.03
Pāveh|493|35.04,46.36
Gueznaia|309|35.70,-5.89
Novo Progresso|215|-7.15,-55.38
Sarubetsu|154|42.87,143.34
Santa Quitéria do Maranhão|343|-3.50,-42.56
Didouche Mourad|652|36.45,6.64
Omigawa|327|35.85,140.62
Wexford|198|40.63,-80.06
Avanigadda|177|16.02,80.92
Villanueva de la Serena|1345|38.98,-5.80
Key West|322|24.56,-81.78
Río Guayabal de Yateras|937|20.37,-75.02
Mussoorie|571|30.45,78.07
Koper|2462|45.55,13.73
Lopez|345|13.88,122.26
Almonte|444|37.26,-6.52
Tecax|273|20.21,-89.29
Český Těšín|917|49.75,18.63
Kuttippuram|369|10.84,76.03
Punaauia|2398|-17.63,-149.60
Cangas do Morrazo|887|42.26,-8.78
Jaleshwar|267|21.80,87.22
Retreat|61|-34.06,18.48
Kushikino|511|31.72,130.27
Felipe Carrillo Puerto|359|19.58,-88.05
Machachi|104|-0.51,-78.57
Cruzeiro|137|-15.79,-47.94
Idstein|469|50.22,8.27
Haysyn|807|48.81,29.38
Zirndorf|213|49.44,10.95
Néa Filadélfeia|457|38.03,23.74
Geldermalsen|1238|51.88,5.29
Randolph|914|40.85,-74.58
Tosa|817|33.50,133.44
Żagań|1519|51.62,15.31
Temple Terrace|322|28.04,-82.39
Bandar-e Deylam|1278|30.05,50.16
Luján de Cuyo|1521|-33.04,-68.88
Jais|102|26.26,81.55
Wilmslow|30|53.33,-2.23
Owatonna|697|44.08,-93.23
Staveley|30|53.27,-1.35
Kłodzko|449|50.43,16.66
Anaime|562|4.40,-75.44
Yanzibu|28|34.51,117.70
Kallam|13|18.58,76.02
Bresso|235|45.54,9.19
Raojān|77|22.54,91.92
Pawāyan|102|28.07,80.10
Homewood|1110|33.47,-86.80
Monsefú|498|-6.87,-79.87
Sahuarita|188|31.96,-110.96
Thetford-Mines|173|46.09,-71.31
Los Palacios|1204|22.59,-83.25
Aş Şanamayn|1630|33.07,36.18
Melouza|1424|35.98,4.19
Valente Diaz|670|19.16,-96.22
Mogtédo|2301|12.28,-0.84
Oyonnax|572|46.26,5.66
Narutō|327|35.60,140.42
Imsil|479|35.61,127.28
Irugūr|64|11.02,77.06
Diébougou|2159|10.96,-3.25
Krasnoarmeysk|1027|56.10,38.13
Nabua|1203|13.41,123.37
Olpe|317|51.03,7.85
Jevargi|33|17.01,76.77
Maple Valley|399|47.39,-122.05
Jumilla|621|38.48,-1.32
Az Zahrā’|1328|32.68,12.87
Huejotzingo|180|19.16,-98.41
Zavodoukovsk|406|56.50,66.55
Guaraí|864|-8.83,-48.51
Coleraine|788|55.13,-6.67
Farnworth|30|53.55,-2.40
Arnstadt|1099|50.84,10.95
Mechcheri|64|11.83,77.94
Silao|183|25.08,85.43
Tchamba|1524|9.03,1.42
Mufumbwe|875|-13.14,25.01
Tacámbaro de Codallos|416|19.24,-101.46
Khajuraho Group of Monuments|148|24.85,79.93
Silapathar|334|27.59,94.72
Al-'Alam|1247|34.71,43.70
Noborito|81|35.62,139.56
Hazelwood|616|38.77,-90.37
Troy|346|40.04,-84.20
Dākor|45|22.75,73.15
Tall Rif‘at|145|36.47,37.09
Sepuka|1050|-4.75,34.53
Yoshii|749|36.25,138.98
Horb am Neckar|497|48.44,8.69
Wadgaon|13|16.84,74.31
Ḩaql|1455|29.29,34.95
Shanghuang|1|31.32,109.48
Wągrowiec|559|52.81,17.20
Aschersleben|1021|51.76,11.46
Kirimbi|1256|-2.26,29.20
Lemoore|79|36.30,-119.78
Marcavelica|486|-4.88,-80.71
Hjørring|1375|57.46,9.98
Rustāq|1915|37.13,69.83
Kelīshād va Sūdarjān|204|32.55,51.53
Karor|11|31.22,70.95
Núi Sập|633|10.26,105.27
Deori Khās|148|23.39,79.02
Jandiāla|191|31.16,75.62
Tejupilco de Hidalgo|189|18.91,-100.15
Baima|1|29.40,107.54
Concepcion Ibaba|345|13.92,121.46
Balakrishnapuram|64|10.36,78.00
Mint Hill|347|35.18,-80.65
Ridgewood|914|40.98,-74.12
Clydebank|489|55.90,-4.41
Bang Pakong|2094|13.54,100.99
Herdecke|317|51.40,7.44
Cangkat Jong|410|3.99,101.12
Piraí do Sul|156|-24.53,-49.95
Kot Diji|17|27.34,68.71
Igaci|311|-9.54,-36.63
Frauenfeld|2463|47.56,8.90
Panayāttur Vadakkumbhāgam|369|8.95,76.62
White River|747|-25.33,31.01
Quinta Do Conde|1520|38.57,-9.04
Qilian|120|38.18,100.24
Rinteln|580|52.19,9.08
Khān Neshīn|2174|30.55,63.79
Metemma|627|12.95,36.16
Yehud Monosson|947|32.03,34.89
Malinau|986|3.59,116.62
‘Aţārūt|1300|31.87,35.22
Urucurituba|135|-3.13,-58.16
Oullins|572|45.71,4.81
Mount Gambier|221|-37.83,140.78
Mochibaru|710|31.76,131.13
Le Creusot|1305|46.81,4.42
Bacoli|349|40.80,14.07
Riyāḑ al Khabrā’|415|26.07,43.55
Cabot|1148|34.97,-92.02
Amandelbult|940|-24.82,27.30
Xituo|1|30.41,108.22
Jarocin|559|51.97,17.50
Pāsighāt|1961|28.07,95.33
Kheda|45|22.75,72.69
Qacha’s Nek|2464|-30.12,28.69
Nagar|94|27.42,77.10
Eket|660|4.64,7.92
Reedley|79|36.60,-119.45
Kamba|1576|11.85,3.65
Ad-Dindar|1004|13.33,34.09
Soure|215|-0.72,-48.52
São João Nepomuceno|110|-21.54,-43.01
Bafut|683|6.08,10.10
Heemstede|418|52.35,4.62
Edgewood|517|39.42,-76.29
Shek Kip Mei Estate|666|22.33,114.17
Batabo|145|36.13,36.74
Meadow Woods|322|28.39,-81.37
Beuningen|1238|51.86,5.77
South Portland|1883|43.64,-70.24
Viswanatham|64|9.43,77.80
Valle de Bravo|189|19.19,-100.13
Aracoiaba|122|-4.37,-38.81
Kamalāpuram|33|15.30,76.48
Ekazhevo|1283|43.21,44.82
Zhongxing New Village|35|23.96,120.69
New Milton|30|50.76,-1.67
Nubl|145|36.38,36.99
Poranki|177|16.48,80.71
Castelfranco Veneto|978|45.67,11.93
Übach-Palenberg|317|50.92,6.12
Shāhedshahr|41|35.57,51.09
Oltiariq|880|40.39,71.47
Pangkalan Brandan|119|4.02,98.28
Val-d'Or|173|48.10,-77.80
Parangipettai|64|11.49,79.76
Anjozorobe|237|-18.40,47.87
West Whittier-Los Nietos|79|33.98,-118.07
Andipalayam|64|11.09,77.31
Ganghwa-gun|96|37.75,126.49
Lebanon|198|40.34,-76.41
Tougué|1579|11.45,-11.66
Adampur|232|29.28,75.47
Kakkanad|369|10.02,76.34
Coulsdon|30|51.32,-0.14
Jacutinga|110|-22.29,-46.61
Crowthorne|30|51.37,-0.79
Ōwa|749|36.20,139.49
Mar de Ajó|514|-36.73,-56.68
Arame|343|-4.89,-46.01
San Vicente de Cañete|1214|-13.08,-76.39
Meckenheim|317|50.62,7.03
Helmstedt|580|52.23,11.01
Subaykhān|943|34.85,40.60
Hawarden|752|53.18,-3.03
Ninohe|892|40.29,141.31
Kireyevsk|609|53.93,37.92
Taquaritinga do Norte|187|-7.90,-36.04
Nakatsukuma|1048|33.32,130.44
Rottweil|497|48.17,8.63
Mixquiahuala de Juárez|981|20.23,-99.21
Talikkulam|369|10.44,76.09
Luzilândia|363|-3.46,-42.37
Colonelganj|102|27.13,81.70
The Palm Jumeirah|80|25.12,55.14
Sendafa|638|9.15,39.02
Yoshida-kasugachō|393|37.68,138.88
SS2|223|3.12,101.62
Quart de Poblet|382|39.48,-0.44
Zanesville|346|39.94,-82.01
Prince Edward|103|44.00,-77.25
Mehndāwal|102|26.98,83.11
Soko|95|-7.48,112.43
Koelwār|183|25.58,84.80
Xiasi|67|26.52,107.78
Ganei Tikva|947|32.06,34.87
Colleyville|131|32.88,-97.16
Bungku|731|-2.55,121.97
Salaga|2465|8.55,-0.52
Tupaciguara|110|-18.59,-48.70
Navrongo|1747|10.89,-1.09
Harūr|64|12.05,78.48
Duiven|1238|51.95,6.01
Canton|584|34.24,-84.49
Repelón|271|10.50,-75.12
Thatcham|30|51.40,-1.26
Dongen|1038|51.63,4.94
Luénoufla|682|7.07,-6.24
Mmopone|1699|-24.57,25.87
Assendelft|418|52.47,4.74
Senador Pompeu|122|-5.59,-39.37
Bannūr|33|12.33,76.86
Mūl|13|20.07,79.68
Heppenheim an der Bergstrasse|469|49.64,8.63
Saddleworth|30|53.55,-2.00
Moskháton|457|37.95,23.68
Ossining|31|41.16,-73.86
Hŭkkyo-ri|859|38.80,125.79
Motatán|1019|9.39,-70.59
Três Passos|217|-27.46,-53.93
Kuttampuzha|369|10.15,76.74
Queimadas|111|-10.98,-39.63
Karuva|369|8.95,76.60
Salem|644|37.29,-80.05
Malemba-Nkulu|1159|-8.04,26.80
Aţ Ţafīlah|2466|30.84,35.60
Ayutuxtepeque|566|13.74,-89.20
Mwinilunga|875|-11.74,24.43
Dorāha|191|30.80,76.02
Koothanallur|64|10.72,79.52
Zelino|2467|41.98,21.06
Limonar|1361|22.95,-81.41
Pfungstadt|469|49.81,8.60
Rickmansworth|30|51.64,-0.48
Khātegaon|148|22.60,76.91
Neietsu|814|37.18,128.47
San Rafael|810|9.93,-84.14
Burlington|1115|40.81,-91.11
Capão do Leão|217|-31.76,-52.48
Saratoga Springs|1107|40.35,-111.90
Nīlēshwar|369|12.26,75.14
Kamimaruko|751|36.32,138.27
Tocopilla|711|-22.09,-70.20
Idaga Hamus|637|14.19,39.56
Chinahsen|608|9.51,42.61
Worabe|1199|7.85,38.19
Majuro|2468|7.09,171.38
Utena|2469|55.50,25.60
Querecotillo|486|-4.84,-80.65
Elmadağ|84|39.92,33.23
Pudsey|30|53.80,-1.66
Kamaqhekeza|747|-25.67,31.86
Pérama|457|37.97,23.57
Mpongwe|453|-13.51,28.16
Bom Jesus|363|-9.07,-44.36
Lamu|2470|-2.27,40.90
Showţ|523|39.22,44.77
Ixtepec|988|16.56,-95.10
Ibatiba|574|-20.23,-41.51
Melrose Park|113|41.90,-87.86
Edaicode|64|8.38,77.20
Coração de Jesus|110|-16.69,-44.37
Ouled Mimoun|1249|34.90,-1.03
Guadalupe|304|-7.25,-79.48
Hénin-Beaumont|1029|50.41,2.96
Salamína|457|37.96,23.50
Diego Martin|2471|10.72,-61.57
Starkville|1332|33.45,-88.82
Omutninsk|588|58.67,52.19
Rhosllannerchrugog|752|53.01,-3.06
Kadakkavoor|369|8.68,76.77
Dolynska|1095|48.12,32.78
Haludbani|238|22.75,86.21
Shardara|1063|41.26,67.97
King Khalid Military City|259|27.91,45.55
Ituporanga|456|-27.41,-49.60
Pita|1768|11.06,-12.39
Witham|30|51.80,0.64
Wassenaar|364|52.15,4.40
Veghel|1038|51.62,5.55
Nerekhta|925|57.46,40.57
Coloncito|894|8.33,-72.09
Nelidovo|684|56.23,32.77
Pirapozinho|14|-22.28,-51.50
Bad Honnef|317|50.64,7.23
Wierden|1333|52.36,6.59
Chāndor|13|20.33,74.24
Orvault|832|47.27,-1.62
Sundarnagar|1250|31.54,76.91
Waddinxveen|364|52.05,4.65
Karungappalli|369|9.10,76.54
Amarpur|183|25.04,86.90
Lochearn|517|39.34,-76.72
Gadkhol|45|21.64,73.01
Jiwani|201|25.05,61.75
Chanhassen|697|44.86,-93.53
Markkleeberg|530|51.28,12.37
Profesor Salvador Mazza|573|-22.05,-63.69
Banganapalle|177|15.32,78.23
Yushkovo|1027|55.56,36.97
Anajatuba|343|-3.26,-44.62
Arizona|1085|15.63,-87.32
Khánh Hòa|633|10.68,105.17
Pangil|345|14.40,121.47
Vynohradiv|1304|48.14,23.04
Obertshausen|469|50.07,8.85
Aïn Arnat|998|36.19,5.31
Hercules|79|38.02,-122.29
Guamal|594|9.14,-74.22
Vohibinany|795|-17.35,49.03
Emiliano Zapata|189|19.34,-98.97
Panjim|75|44.01,81.42
Anūpshahr|102|28.36,78.27
Cabagan|1274|17.43,121.77
Galt|79|38.25,-121.30
Jalālābad|102|29.62,77.44
Thamaga|1699|-24.67,25.54
Abala|637|14.23,37.00
Requena|742|-5.06,-73.85
Quillabamba|669|-12.86,-72.69
Chitaguppa|33|17.70,77.22
Dimtu|1142|6.93,38.13
Nanchital de Lázaro Cárdenas del Río|670|18.07,-94.41
Daura|451|13.03,8.32
Pszczyna|901|49.98,18.95
Griesheim|469|49.86,8.57
Zittau|530|50.90,14.81
Douar Dahmani|1404|37.10,9.81
Prior Lake|697|44.71,-93.42
Bābra|45|21.85,71.31
Aimorés|110|-19.50,-41.06
Guaporé|217|-28.85,-51.89
Phú Quý|979|10.52,108.93
Tanabi|14|-20.63,-49.65
Ibrā’|2472|22.69,58.53
Kithor|102|28.87,77.94
Reinbek|995|53.52,10.25
Kallūr Vadakummuri|369|10.25,76.33
La Guaira|1582|10.60,-66.93
Guanajay|1852|22.93,-82.69
Itogawa|745|34.03,135.25
Assemini|1352|39.29,9.00
Grandview|616|38.89,-94.53
Clinton|1332|32.34,-90.32
Wolfen|1021|51.66,12.27
Cândido Sales|111|-15.51,-41.24
Machhlīshahr|102|25.69,82.41
Kinzan|461|36.10,127.49
Yarmouth|466|41.71,-70.23
Surif City|1300|31.65,35.06
Choi Wan Estate (I & II)|675|22.33,114.21
Goldasht|204|32.63,51.44
Petrila|1861|45.45,23.42
Tebedu|707|1.03,110.36
Sainte-Thérèse|173|45.64,-73.83
Sapanca|902|40.69,30.27
Donghol-Sigon|1579|11.80,-12.22
Ijūin|511|31.62,130.40
Rumphi|1005|-11.02,33.86
Yuriria|197|20.21,-101.13
Varel|580|53.40,8.14
Sandusky|346|41.45,-82.71
Zou|1025|6.98,-7.80
Reguiba|1207|33.56,6.70
Gros Islet|2473|14.07,-60.95
Balch Springs|131|32.73,-96.62
Mata Grande|311|-9.12,-37.73
Bagha Purana|191|30.69,75.10
White Bear Lake|697|45.08,-93.01
Bhānder|148|25.74,78.75
Vilyuchinsk|1223|52.93,158.41
Maaseik|563|51.10,5.78
Brodowski|14|-20.99,-47.66
Coudekerque-Branche|1029|51.02,2.39
Chaska|697|44.79,-93.60
Taquari|217|-29.80,-51.86
Limoeiro de Anadia|311|-9.74,-36.50
Chai Badan|1985|15.20,101.13
Azhikkōd|369|11.92,75.34
Pico Truncado|1645|-46.80,-67.96
Uttiramerūr|64|12.61,79.76
Harvey|113|41.61,-87.65
Dasūya|191|31.82,75.65
Gursarāi|102|25.62,79.18
Lučenec|1807|48.33,19.67
Middle River|517|39.33,-76.44
Woodstock|113|42.31,-88.45
Mostovskoy|357|44.41,40.79
Murree|11|33.91,73.39
Piranhas|311|-9.62,-37.76
Pāonta Sāhib|1250|30.44,77.62
Erlun|35|23.77,120.41
Tirorā|13|21.40,79.93
Itaí|14|-23.42,-49.09
Gelibolu|1372|40.41,26.67
Ardmore|446|34.17,-97.14
Lockport|113|41.59,-88.06
Woodburn|467|45.14,-122.86
Malyn|971|50.77,29.24
Nacka|210|59.31,18.16
Phumĭ Véal Tônsay|2347|11.70,104.58
Ciudad Altamirano|462|18.36,-100.67
Fuhuan|1|28.83,106.76
Netphen|317|50.92,8.10
Ambohidratrimo|237|-18.82,47.43
Berchem-Sainte-Agathe|319|50.87,4.30
Coihueco|1346|-36.63,-71.83
Álamo|670|20.91,-97.68
Watermael-Boitsfort|319|50.80,4.41
Butzbach|469|50.43,8.67
Wyandotte|475|42.21,-83.15
Vezirköprü|723|41.14,35.45
Oga|863|39.87,139.85
Herblay-sur-Seine|141|48.99,2.17
Bardsīr|522|29.92,56.57
Wendou Borou|1356|11.43,-13.88
Tatarsk|192|55.22,75.98
Zhoubai|1|29.53,108.82
Teluk Nibung|119|3.00,99.82
Rājgurunagar|13|18.87,73.90
Santa Ana|669|-12.87,-72.72
Luchingu|1392|-10.90,39.33
Flémalle-Haute|1160|50.60,5.44
Gan Yavne|947|31.79,34.71
Enzan|1196|35.70,138.73
Bologoye|684|57.89,34.05
Victoria|1007|-32.62,-60.15
Saryaghash|1063|41.46,69.17
Makó|1298|46.22,20.48
Ban Xénô|1473|16.68,104.99
Mauldin|1379|34.78,-82.31
Pottaneri Nallakavundanpatti|64|11.80,77.86
Belvidere|113|42.26,-88.84
Sidi Mérouane|1925|36.52,6.26
Kamaruddinnagar|18|28.68,77.05
Gauripur|334|26.08,89.96
Rānia|232|29.52,74.84
Phước An|663|12.71,108.30
Awati|75|38.61,77.40
Tanjungtiram|119|4.06,98.37
Mugalivakkam|64|13.02,80.17
Blackheath|30|51.46,0.01
Thazhecode|369|11.32,75.98
Nohsar|201|30.24,66.89
Yamazakichō-nakabirose|209|35.00,134.55
Saiha|888|22.49,92.98
Mosbach|497|49.35,9.15
Chinna Salem|64|11.63,78.87
Āshkhāneh|1192|37.56,56.92
Cuautlancingo|180|19.09,-98.27
Canhotinho|187|-8.88,-36.19
Fuzuli|2474|39.60,47.15
El Fahs|2475|36.37,9.91
Xuân Mai|34|20.90,105.58
Changxin|40|38.67,106.33
Vayalār|369|9.71,76.34
Valls|182|41.29,1.25
Sanchaba|1634|13.42,-16.71
Raqo|608|6.42,45.85
Akune|511|32.02,130.20
Sandomierz|1190|50.68,21.75
Pinheiral|43|-22.51,-44.00
Roth|213|49.25,11.09
Ris-Orangis|141|48.65,2.41
Hachimantai|892|39.90,141.13
Las Flores|514|-36.01,-59.10
Ahraura|102|25.02,83.03
Lushan|67|26.65,107.78
Rampachodavaram|177|17.44,81.78
Villaricca|349|40.92,14.19
Hannoversch Münden|580|51.42,9.65
Māngrol|94|25.33,76.51
Springfield|198|39.93,-75.34
Campechuela|1189|20.23,-77.28
Akyazı|902|40.69,30.62
Pirenópolis|208|-15.85,-48.96
Belluno|978|46.14,12.22
Ishii|955|34.07,134.44
Shrīrangapattana|33|12.42,76.68
Moscow|1039|46.73,-117.00
Rioja|2083|-6.06,-77.17
Longcheng|72|35.00,105.97
Milford|466|42.14,-71.52
Ambam|1613|2.38,11.28
West Memphis|1148|35.15,-90.18
Kharkhauda|232|28.88,76.91
Kantai|183|26.21,85.30
Santa Perpètua de Mogoda|182|41.53,2.18
Santa Cruz de los Taques|1010|11.82,-70.26
Ust’-Katav|272|54.94,58.18
Kanigiri|177|15.41,79.51
Athens|346|39.33,-82.10
Chengannūr|369|9.32,76.62
Vught|1038|51.65,5.29
Mercer Island|399|47.57,-122.22
Lady Frere|305|-31.70,27.23
Elgin|489|57.65,-3.32
Sohāgpur|148|22.70,78.20
Lempäälä|974|61.32,23.75
Hattersheim|469|50.07,8.49
Chandauli|102|25.26,83.27
Sīwah|1242|29.20,25.52
Rumāḩ|74|25.56,47.16
Bridgeton|914|39.43,-75.23
Batu Berendam|520|2.25,102.25
Boussé|2301|12.66,-1.90
Kanbalu|787|23.20,95.52
Yahyalı|224|38.10,35.36
Christiana|746|-27.91,25.16
Nepomuceno|110|-21.23,-45.23
Yŏnmu|461|36.13,127.10
Sucy-en-Brie|141|48.77,2.53
Pak Phanang|1608|8.35,100.20
Velur|64|11.11,78.00
Paramathi Velur|64|11.19,77.96
Mogaung|1673|25.31,96.94
Härnösand|1987|62.63,17.94
Naubatpur|183|25.50,84.96
Lainate|235|45.57,9.03
Conde|383|-7.26,-34.91
Kriens|1750|47.03,8.29
Encarnación de Díaz|219|21.53,-102.24
Rāmshīr|378|30.89,49.41
Isleworth|30|51.48,-0.34
Sāndi|102|27.29,79.95
Maplewood|914|40.73,-74.27
Nyūzen|693|36.94,137.50
Xianglong|1|30.26,106.58
Soledad|79|36.42,-121.33
Ellwangen|497|48.96,10.13
Hindley|30|53.53,-2.58
Ar Ruways|169|24.11,52.73
Dombe Grande|541|-12.95,13.10
Chitembo|773|-13.55,16.63
Satuba|311|-9.56,-35.82
Brooklin|103|43.96,-78.96
Fallingbrook|103|45.48,-75.48
Bojia|92|26.47,111.97
Funyan Bīra|638|9.40,42.32
Pitsea|30|51.56,0.51
Seririt|450|-8.19,114.94
Qiryat HaYovel|331|31.77,35.17
Daliyat al Karmel|908|32.69,35.05
Padam|2265|33.47,76.88
Marayur|369|10.28,77.16
Kolasib|888|24.22,92.68
Shiraguppi|13|16.62,74.71
Qeshm|777|26.95,56.27
Marina di Carrara|756|44.04,10.04
Stung Treng|2476|13.53,105.97
Muang Xay|2477|20.69,101.98
Vang Vieng|2478|18.92,102.45
Ampahana|1695|-14.75,50.22
Bandar Puncak Alam|380|3.24,101.43
Taman Desa|223|3.11,101.69
Nijverdal|1333|52.36,6.47
Hoensbroek|1492|50.92,5.93
Mian Sahib|17|28.15,68.64
Knjazevac|253|43.57,22.26
Volokolamsk|1027|56.03,35.97
Shali|883|43.15,45.90
Dyat’kovo|671|53.60,34.34
Gur’yevsk|537|54.28,85.95
Sirari|1218|-1.25,34.48
Manyoni|1050|-5.75,34.83
Liwale|1651|-9.77,37.93
Igurusi|554|-8.85,33.85
Mhalamba|848|-2.58,32.01
Farmington|1357|41.72,-72.83
Sho‘rchi|1220|38.00,67.79
Quang Minh|34|21.19,105.77
Ecopark|1516|20.96,105.93
Midstream|26|-25.92,28.20
Ingelheim am Rhein|1080|49.97,8.06
Citong|35|23.76,120.50
Jarābulus|145|36.82,38.01
Nossa Senhora das Dores|455|-10.49,-37.19
Brownsburg|360|39.84,-86.40
Santa Maria do Pará|215|-1.35,-47.58
Souza Gare|239|4.23,9.62
Petit-Bourg|2040|16.19,-61.59
Saginaw Township North|475|43.46,-84.01
San Andrés Itzapa|1636|14.62,-90.84
Edwardsville|113|38.81,-89.95
Kinoshita|751|35.90,137.99
San Felipe|810|9.90,-84.11
Radovis|2479|41.64,22.46
Ābu|94|24.59,72.72
Sadulshahar|94|29.91,74.18
Zverevo|290|48.03,40.12
Chalk Farm|30|51.54,-0.15
Borāwar|94|27.02,74.68
Vsetín|1824|49.34,18.00
Riverside|346|39.78,-84.12
Talisay|345|14.09,121.02
Baggabag B|1274|16.51,121.19
Athens|1110|34.80,-86.97
Piritiba|111|-11.73,-40.56
Marutharōd|369|10.78,76.70
Kutkai|1200|23.46,97.94
Gajwel|42|17.85,78.68
Darreh Shahr|1389|33.14,47.38
Burg bei Magdeburg|1021|52.27,11.85
Devarshola|64|11.54,76.44
Itsukaichi|23|35.73,139.22
Lagoa Grande|187|-9.00,-40.27
Sanger|79|36.71,-119.56
Kunda|102|25.72,81.51
Ishige|946|36.12,139.97
Zee Kone|68|16.95,96.10
Westmont|113|41.80,-87.98
Grigny|141|48.65,2.39
Bedburg|317|50.99,6.57
Treviglio|235|45.52,9.59
Boeng Kak Pir|199|11.57,104.89
La Banda|2083|-6.49,-76.34
Wakefield|466|42.51,-71.07
Sakleshpur|33|12.94,75.78
Brackel|317|51.53,7.54
Perundurai|64|11.28,77.59
Yoqne‘am ‘Illit|1783|32.65,35.09
Hakha|2480|22.64,93.61
Zărnești|993|45.56,25.32
Rockledge|322|28.35,-80.73
Hastings|606|40.59,-98.39
Alba|372|44.70,8.03
Santeramo in Colle|854|40.79,16.76
Cave Spring|644|37.23,-80.01
Mundargi|33|15.21,75.88
Orhei|2481|47.39,28.83
North Tustin|79|33.76,-117.79
Três de Maio|217|-27.77,-54.24
Māchhīwāra|191|30.92,76.20
Shahe|1|30.83,108.35
Nainpur|148|22.43,80.11
East Amherst|31|43.02,-78.70
Gar|365|32.50,80.10
Elefsína|457|38.04,23.54
En Nâqoûra|1285|33.12,35.14
Hunucmá|273|21.02,-89.88
Tarāna|148|23.33,76.04
Cruces|1206|22.34,-80.27
Jardín América|868|-27.04,-55.23
‘Ara-‘Ar‘ara|908|32.50,35.09
Renhe|48|26.42,101.02
Sagurē|638|7.75,39.15
Mehal Mēda|627|10.31,39.66
Keirao Bitra|926|24.71,93.97
Yaypan|880|40.38,70.82
Yangiobod|1194|41.12,70.09
Tacaratu|187|-9.11,-38.15
Daphne|1110|30.60,-87.90
Whitehall Township|198|40.67,-75.50
Jucás|122|-6.53,-39.53
Ahmadpur Sial|11|30.68,71.74
Apiaí|14|-24.51,-48.84
Newport|30|50.70,-1.29
Piracanjuba|208|-17.30,-49.02
Kānth|102|29.06,78.63
Martinópolis|14|-22.15,-51.17
Puyo|2482|-1.49,-78.00
Charkhāri|102|25.40,79.75
Cobly|2028|10.49,1.00
Kushtagi|33|15.76,76.19
Skegness|30|53.14,0.34
Churi|238|23.65,85.01
Herne Bay|30|51.37,1.13
Nasukarasuyama|577|36.65,140.16
Costa Rica|389|24.59,-107.39
Vellalūr|64|10.98,77.03
Nurar|62|32.90,70.53
Soignies|1160|50.58,4.07
Wertheim|497|49.76,9.51
Srīperumbūdūr|64|12.97,79.94
Paducah|490|37.08,-88.60
Dalandzadgad|2483|43.57,104.42
Muthutala|369|10.84,76.16
Ganshoren|319|50.87,4.32
Luoping|1|31.21,110.09
Selby|30|53.78,-1.07
Gitesi|1256|-2.11,29.40
Jenjarum|380|2.87,101.49
Cliffside Park|914|40.82,-73.99
Gagarin Shahri|1230|40.66,68.17
João Dourado|111|-11.34,-41.66
Uherské Hradiště|1824|49.07,17.46
Rudolstadt|1099|50.72,11.34
Onda|382|39.96,-0.26
Mahwa|94|27.05,76.93
Kandahār|13|18.87,77.19
Elmwood Park|113|41.92,-87.81
Fālna|94|25.27,73.24
Avilala|177|13.61,79.42
Gonaté|682|6.90,-6.24
Ghoti Budrukh|13|19.72,73.63
Ar Rām wa Ḑāḩiyat al Barīd|1300|31.85,35.23
Vineyard|79|38.46,-121.35
Lodi|914|40.88,-74.08
Santa Rita do Passa Quatro|14|-21.71,-47.48
Thetford|30|52.42,0.75
Nørresundby|1375|57.06,9.92
Ebebiyin|2484|2.15,11.33
Guastatoya|2485|14.85,-90.07
Itaporanga|383|-7.30,-38.15
Hazleton|198|40.96,-75.97
Makokou|2486|0.57,12.86
Kosan|826|38.86,127.42
Takum|730|7.27,9.98
Shelui|1050|-4.37,34.20
Chimala|554|-8.86,34.02
Perevalsk|716|48.44,38.83
Susurluk|1033|39.91,28.16
Longchi|1|28.61,109.05
Hehua|48|24.97,98.39
Manikchari|77|22.84,91.84
Coronado|79|32.69,-117.18
Fresnes|141|48.76,2.32
Safīpur|102|26.74,80.34
Gimja Bēt Maryam|627|10.85,36.88
Ginja Bet|627|10.85,36.89
Brāhmana Periya Agrahāram|64|11.37,77.71
La Calera|143|-31.35,-64.34
Buzovna|128|40.52,50.11
Apolda|1099|51.03,11.52
Eagle River|895|61.32,-149.57
Hatonuevo|1201|11.07,-72.77
Gohyakkoku|693|36.66,137.32
São Lourenço do Oeste|456|-26.36,-52.85
Thirunavaya|369|10.87,75.99
Anklesvar INA|45|21.62,73.03
Vittorio Veneto|978|45.98,12.30
South Salt Lake|1107|40.72,-111.89
Calahorra|1340|42.31,-1.97
Kalamnūri|13|19.67,77.31
Solenzo|1921|12.18,-4.08
Tel Sheva‘|1057|31.25,34.86
Paris|131|33.66,-95.56
Zafar|1194|40.98,68.90
Niellé|655|10.20,-5.62
Market Harborough|30|52.48,-0.92
Attendorn|317|51.13,7.90
Romainville|141|48.89,2.43
Northport|1110|33.23,-87.58
Payshamba Shahri|510|40.01,66.23
Lanaken|563|50.89,5.65
Kabrāi|102|25.40,80.00
Rahad al Bardi|529|11.30,23.88
Pepa|1297|-7.70,29.78
Anping|1|30.96,109.35
Norden|580|53.60,7.21
Ilaiyankudi|64|9.63,78.62
Kampung Jelutong Tengah|367|1.47,103.57
Wetzikon|694|47.33,8.80
Sarandi|217|-27.94,-52.92
Yengitam|75|43.75,81.66
Uniondale|31|40.70,-73.59
Ponca City|446|36.71,-97.09
Santana|111|-12.98,-44.05
Muskego|534|42.91,-88.14
Collinsville|113|38.67,-89.98
Nowa Ruda|449|50.58,16.50
Talwāra|191|31.94,75.89
Gouré|841|13.98,10.27
Fīrozpur Jhirka|232|27.79,76.94
Orta di Atella|349|40.96,14.27
Ubiratã|156|-24.55,-52.99
Tres Isletas|891|-26.34,-60.43
Tijāra|94|27.93,76.86
Reading|466|42.53,-71.10
Chenjiaba|1|30.81,108.41
Bintuni|1428|-2.11,133.52
Bamusso|1072|4.46,8.90
San Francisco de Yojoa|392|15.01,-87.97
Pūnāhāna|232|27.86,77.20
Cugir|1916|45.84,23.37
Short Pump|644|37.65,-77.61
Belmont|466|42.40,-71.18
Dedham|466|42.24,-71.17
Las Heras|1645|-46.54,-68.93
Sandviken|1803|60.62,16.77
De Pere|534|44.45,-88.06
Zumpango del Río|462|17.65,-99.53
Brasil Novo|215|-3.31,-52.54
Bacchus Marsh|53|-37.67,144.44
La Paz|1007|-30.74,-59.65
Castro Alves|111|-12.77,-39.43
Chilaw|2150|7.58,79.80
João Lisboa|343|-5.45,-47.40
Tattānkuttai|64|11.44,77.72
Chentuan|27|35.50,119.27
São Geraldo do Araguaia|215|-6.40,-48.55
Lustenau|2052|47.43,9.66
Adiaké|1433|5.29,-3.30
Kanowit|707|2.10,112.15
G’allaorol Shahri|1230|40.03,67.59
Minning|40|38.25,105.97
Kut Chap|1437|17.43,102.57
New Yekepa|1923|7.58,-8.54
Koro|1208|14.06,-3.08
Laredo|304|-8.09,-78.96
Ivoti|217|-29.59,-51.16
Igbeti|83|8.75,4.13
Saltpond|1119|5.21,-1.06
Phillaur|191|31.02,75.79
Kakonko|1030|-3.28,30.96
Tuwaite|75|37.34,79.77
Muktāgācha|1070|24.76,90.26
Caledonia|534|42.81,-87.92
Mola di Bari|854|41.06,17.09
Yanjing|1|29.94,106.35
Fontenay-aux-Roses|141|48.79,2.29
Pākāla|177|13.45,79.11
Mont-Dore|1661|-22.26,166.57
San Luis Jilotepeque|1308|14.65,-89.72
Kajiado|1254|-1.85,36.78
Kirovsk|1689|59.88,31.00
Waldkraiburg|213|48.21,12.40
Décines-Charpieu|572|45.77,4.96
Inkster|475|42.29,-83.31
Monte Caseros|793|-30.25,-57.64
Hinjilicut|267|19.48,84.74
Nan|2487|18.78,100.78
Vincentown|914|39.93,-74.75
Damua|148|22.19,78.47
Aci Catena|471|37.61,15.14
Kabarnet|2488|0.49,35.74
Arauco|1078|-37.25,-73.32
Ezhudesam|64|8.27,77.14
Siraha|951|26.65,86.21
Bixby|446|35.94,-95.88
Bystrc|706|49.23,16.53
Martos|444|37.72,-3.97
Al Quşayr|1131|26.11,34.28
Uvinza|1030|-5.10,30.39
Emporia|719|38.40,-96.18
Fort Dodge|1115|42.50,-94.17
Nyalikungu|972|-3.18,33.78
Walker|475|43.00,-85.77
Marcovia|1792|13.29,-87.31
Andol|42|17.81,78.08
Newton-le-Willows|30|53.45,-2.60
Vale of Leven|489|55.97,-4.58
Lami|1665|-18.11,178.41
Oleshky|1894|46.63,32.72
Shāmgarh|148|24.19,75.64
Zaraysk|1027|54.76,38.88
Boquim|455|-11.15,-37.62
Ratanpur|315|22.29,82.17
Phomolong|539|-28.01,27.08
Kodarma|238|24.47,85.59
Wuling|1|30.51,108.26
Zheleznovodsk|664|44.14,43.00
Al Qubbah|1605|32.76,22.24
Saint-Dié-des-Vosges|930|48.28,6.95
Keshorai Pātan|94|25.29,75.94
Ottumwa|1115|41.02,-92.41
Junction City|719|39.03,-96.83
Seal Beach|79|33.74,-118.10
Manibaug Pasig|607|15.10,120.56
Agrestina|187|-8.46,-35.94
Navalgund|33|15.56,75.35
San Borja|1625|-14.85,-66.75
Wajima|626|37.40,136.90
Iaçu|111|-12.77,-40.21
San Luis|2120|15.13,-88.44
Bholav|45|21.72,73.01
Tarpon Springs|322|28.15,-82.76
Bedēsa|1142|6.83,38.08
Franklin|360|39.48,-86.05
Williamnagar|1374|25.50,90.62
Biny Selo|128|40.45,50.09
Etajima|274|34.24,132.48
Sankt Pölten|2084|48.21,15.64
Isnos|768|1.94,-76.24
Tandai|2489|-9.45,159.95
Casigua El Cubo|174|8.75,-72.52
Bijbehara|229|33.79,75.11
Fontaine|572|45.19,5.69
Poxoréu|495|-15.84,-54.39
Gorantla|177|13.98,77.77
Baarn|743|52.21,5.29
Sevlievo|2115|43.02,25.10
Rio Tinto|383|-6.80,-35.08
Imatra|1827|61.17,28.75
Shwegyin|1020|17.92,96.88
Pianjiao|48|26.02,100.58
Duiwelskloof|940|-23.69,30.14
Guama|1133|10.27,-68.82
Herndon|644|38.97,-77.39
Goulburn|51|-34.75,149.72
Taluker Char Doani|214|22.14,89.94
Líšeň|706|49.21,16.69
Ōyanomachi-noboritate|420|32.60,130.43
Austin|697|43.67,-92.97
Dātāganj|102|28.03,79.41
Tamazunchale|428|21.26,-98.79
Salzkotten|317|51.67,8.60
Ranong|2490|9.97,98.63
Nagcarlan|345|14.14,121.42
Teck Whye|52|1.38,103.75
Devrek|1610|41.22,31.96
La Isla|670|18.60,-96.15
Tapejara|217|-28.07,-52.01
Tsim Sha Tsui|690|22.30,114.17
Çayeli|1510|41.09,40.72
Guidiguis|857|10.13,14.71
Tiruppuvanam|64|9.83,78.26
Sachse|131|32.98,-96.60
Pasinler|407|39.98,41.67
Pathum Thani|1517|14.01,100.53
Beohāri|148|24.02,81.38
Qarāwul|1293|37.22,68.78
Guabiruba|456|-27.09,-48.97
Rocinha|43|-22.99,-43.25
Ilha de Itamaracá|187|-7.75,-34.83
Casablanca|811|-33.32,-71.40
Almansa|1252|38.87,-1.10
Pantheeramkavu|369|11.23,75.85
Chharra|102|27.92,78.40
Sun City West|188|33.66,-112.34
Hakui|626|36.88,136.78
Ravānsar|493|34.72,46.65
Mortsel|563|51.17,4.45
Watauga|131|32.86,-97.25
Jiahanbage|75|37.20,79.71
Felixstowe|30|51.96,1.35
Porto Calvo|311|-9.04,-35.40
Lindau|213|47.55,9.68
Kingstown|2491|13.16,-61.23
Hobaramachi|769|37.82,140.55
Cordeirópolis|14|-22.48,-47.46
Angatuba|14|-23.49,-48.41
Jumet|1160|50.44,4.44
Dois Córregos|14|-22.37,-48.38
Gürsu|91|40.22,29.19
Gądów-Popowice Południowe|449|51.13,16.97
Mediouna|82|33.45,-7.52
Zdolbuniv|1024|50.52,26.25
Espargos|2492|16.76,-22.94
Harbu|627|10.92,39.79
Ābderafī|627|13.73,36.45
Ostrov|1123|57.34,28.35
Bereket|1666|39.24,55.52
Kasozi|1090|0.02,30.50
G‘uzor|923|38.62,66.25
Hudkeshwar Buzurg|13|21.08,79.13
Burlington|466|42.50,-71.20
San Benito|131|26.13,-97.63
Sastamala|974|61.35,22.91
Auch|582|43.65,0.59
Ocara|122|-4.49,-38.60
Maga|857|10.84,14.94
Matéri|2028|10.70,1.06
Litoměřice|1681|50.53,14.13
Kim Liên|398|18.88,105.32
Coronel Brandsen|514|-35.17,-58.24
Pindwāra|94|24.80,73.06
Lahewa|119|1.39,97.17
Nyamira|2493|-0.56,34.94
Korbach|469|51.28,8.87
Kulachi|62|31.93,70.46
Vị Thanh|212|9.78,105.47
Freeport|113|42.30,-89.62
Mimoso do Sul|574|-21.06,-41.37
Wenceslau Guimarães|111|-13.69,-39.48
Bruay-la-Buissière|1029|50.48,2.55
Lisieux|1210|49.15,0.23
Slavutych|1130|51.52,30.72
Singāpur|42|17.47,78.13
Forest Grove|467|45.52,-123.11
Victoria|345|14.23,121.33
Hucheng|1|30.81,107.54
Isa|511|32.07,130.61
Xiyu|72|34.05,105.30
Sahaspur|102|29.12,78.62
Inđija|1108|45.05,20.08
Walsrode|580|52.86,9.59
Arriaga|503|16.24,-93.90
Zungeru|676|9.81,6.15
Sarreguemines|930|49.11,7.07
San Felipe|1678|14.62,-91.59
Tbilisskaya|357|45.36,40.20
Novo Mesto|2494|45.80,15.17
Šumperk|1622|49.97,16.97
Torres Vedras|579|39.09,-9.26
Pezinok|677|48.29,17.27
Armyansk|808|46.11,33.69
Delanggu|179|-7.62,110.68
Ugrākheri|232|29.38,77.01
Palmetto Bay|322|25.62,-80.32
Qiryat Shmona|1783|33.21,35.57
Pérez|337|-33.00,-60.77
Friedrichsdorf|469|50.25,8.64
Zottegem|563|50.87,3.81
Abong Mbang|1406|3.98,13.18
Gaz-e Borkhar|204|32.80,51.62
Laitan|1|30.18,106.49
Hūn|2495|29.13,15.95
Belize|543|-4.65,12.77
Kānt|102|27.81,79.79
Lixi|1|28.53,108.61
São Sebastião do Caí|217|-29.59,-51.38
Aldan|1041|58.61,125.40
Viçosa|311|-9.37,-36.24
Jalostotitlán|219|21.17,-102.46
Três Coroas|217|-29.52,-50.78
Yedashe|1020|19.16,96.35
Otara|203|-36.95,174.87
Quarteira|1848|37.07,-8.10
Itabaiana|383|-7.33,-35.33
Bhokardan|13|20.26,75.77
Staunton|644|38.15,-79.07
Selma|79|36.57,-119.61
São Jerônimo|217|-29.96,-51.72
Tiébissou|929|7.16,-5.22
South Windsor|1357|41.82,-72.62
Maheshwar|148|22.18,75.59
Pedra Azul|110|-16.01,-41.30
North Potomac|517|39.10,-77.24
Novopavlovsk|664|43.96,43.63
Jiagao|1|30.89,109.18
La Castellana|620|10.32,123.02
Oliveira do Douro|994|41.12,-8.58
Minas Novas|110|-17.22,-42.59
Thiruthuraipoondi|64|10.53,79.63
Smaliavičy|1420|54.02,28.09
Kertih|673|4.51,103.45
Bridlewood|103|45.29,-75.86
Waterdown|103|43.33,-79.88
Abim|1237|2.70,33.68
Yanfolila|783|11.18,-8.15
San Antonio Tecómitl|15|19.22,-98.99
Homer Glen|113|41.60,-87.94
Taiping|1|30.26,107.29
Bjelovar|2496|45.90,16.85
Saint-Bruno-de-Montarville|173|45.53,-73.35
Torcy|141|48.85,2.65
Gradignan|963|44.77,-0.61
Tombel|1072|4.75,9.67
Junqueiro|311|-9.93,-36.48
Tbeng Meanchey|2497|13.81,104.98
Carahue|1034|-38.71,-73.16
Coral Terrace|322|25.75,-80.30
Kamojimachō-jōgejima|955|34.07,134.35
Adra|444|36.75,-3.02
Thị Trấn Na Dương|1161|21.70,106.96
Białogard|720|54.01,15.99
Przymorze Wielkie|605|54.41,18.60
Norfolk|606|42.03,-97.42
Al Qaşşāşīn|667|30.56,31.93
Noordwijk-Binnen|364|52.23,4.44
Triolet|2498|-20.06,57.55
Diemen|418|52.34,4.96
St Austell|30|50.34,-4.77
Bélabo|1406|4.93,13.30
Skopin|557|53.82,39.55
Birkirkara|2367|35.90,14.46
Barrancas|718|8.77,-70.11
Midland|103|44.75,-79.88
Lanester|1061|47.76,-3.34
Pão de Açúcar|311|-9.75,-37.44
Ridgeland|1332|32.43,-90.13
Taquarituba|14|-23.53,-49.24
Pio|607|15.05,120.52
Zuru|1576|11.44,5.23
Meenambakkam|64|12.98,80.17
Hualqui|1078|-36.97,-72.94
Scaggsville|517|39.15,-76.90
Sotouboua|1524|8.56,0.98
Matriz de Camaragibe|311|-9.15,-35.53
Osiedle Powstańców Śląskich|449|51.09,17.02
Tayga|537|56.07,85.62
Velenje|2499|46.36,15.11
Bad Oldesloe|995|53.81,10.37
Pedro do Rosário|343|-2.97,-45.35
Candelaria|739|28.35,-16.37
Warburg|317|51.49,9.15
Brétigny-sur-Orge|141|48.61,2.31
Shuangshi|1|29.40,105.84
Muret|582|43.46,1.33
Bouna|1014|9.27,-3.00
Massinga|1466|-23.33,35.38
Cudahy|79|33.96,-118.19
Aranđelovac|253|44.31,20.56
Santa Luzia do Paruá|343|-2.54,-45.78
Irauçuba|122|-3.75,-39.78
Ōguchi|129|35.34,136.91
Cupira|187|-8.62,-35.95
Siribala Coro|1135|14.04,-6.11
Tarch’a Sodo|1887|7.15,37.17
Bois-Colombes|141|48.92,2.27
Semënov|257|56.79,44.50
Nikol’sk|568|53.72,46.07
Washington|1107|37.13,-113.51
New Smyrna Beach|322|29.03,-80.93
Ébano|428|22.22,-98.38
Ajim|1693|33.73,10.76
La Unión|514|-34.88,-58.54
Sainte-Suzanne|1324|-20.91,55.61
Chiknāyakanhalli|33|13.42,76.62
South Plainfield|914|40.58,-74.41
Saint-Laurent-du-Maroni|1944|5.50,-54.03
Pasadena|517|39.12,-76.57
Gampola|1559|7.16,80.57
Mahārājgani|183|26.11,84.50
Al Jahrā’|2500|29.34,47.66
Columbine|425|39.59,-105.07
Wangwu|97|19.66,109.29
Syke|580|52.91,8.82
Hitokawame|882|40.64,141.44
Greenbelt|517|39.00,-76.88
Renfrew|489|55.87,-4.39
Ayanavelikulangara Vadakku|369|9.04,76.52
Calafell|182|41.20,1.57
General Emilio Aguinaldo|345|14.18,120.80
Blagnac|582|43.64,1.39
Santa Terezinha de Itaipu|156|-25.44,-54.40
Erandio|790|43.30,-2.97
Sabana de Parra|1133|10.12,-69.04
Kaithoon|94|25.12,75.97
Loreto|1264|22.27,-101.99
Tai’an|1|30.07,105.81
Hérouville-Saint-Clair|1210|49.21,-0.31
Glan|291|5.82,125.20
South Riding|644|38.92,-77.50
Ar Riyāḑ|1181|31.24,30.95
Haitang|1|30.17,107.23
Denkanikota|64|12.53,77.79
Citrus Park|322|28.08,-82.57
Moulay Ali Cherif|1615|31.28,-4.27
Chekkiād|369|11.72,75.64
Boca Del Mar|322|26.35,-80.15
Valparaíso|14|-21.23,-50.87
El Salto|578|23.78,-105.36
Libourne|963|44.91,-0.24
Mayāng Imphāl|926|24.61,93.89
Carutapera|343|-1.21,-46.02
Haliyal|33|15.33,74.76
Ob’|192|54.99,82.71
Herzogenaurach|213|49.57,10.89
Shandan|72|34.75,104.83
Vilankurichi|64|11.07,77.02
Madaya|270|22.21,96.10
Jiquilpan de Juárez|416|19.99,-102.72
Le Bouscat|963|44.86,-0.60
Rajākheri|148|23.86,78.79
Newport|1195|41.49,-71.31
Finnkolo|783|11.27,-5.51
Mahmutlar|240|36.49,32.09
Marcos Juárez|143|-32.70,-62.11
Sitārganj|571|28.93,79.70
Alboraya|382|39.50,-0.35
Spinaceto|130|41.78,12.44
Gotvand|378|32.25,48.81
Carthage|439|36.86,10.33
Královo Pole|706|49.23,16.59
Nueva Loja|2501|0.09,-76.90
Wofo|1|29.91,105.79
Gáldar|739|28.15,-15.65
Nāndgaon|13|20.31,74.66
Debaltseve|354|48.34,38.40
Norton Shores|475|43.17,-86.26
Harsewinkel|317|51.96,8.23
Calliaqua|2491|13.13,-61.19
Ronse|563|50.75,3.60
Siuliban|238|23.75,86.78
Barstow Heights|79|34.87,-117.06
Songgang|4|22.78,113.85
Wallenhorst|580|52.35,8.02
Zikhron Ya‘aqov|908|32.57,34.95
Sakai|946|36.10,139.80
Rockville Centre|31|40.66,-73.64
Boulsa|1493|12.67,-0.57
Hīrna|638|9.22,41.10
Kuala Penyu|593|5.57,115.60
Colonia Caroya|143|-31.02,-64.06
Searcy|1148|35.25,-91.74
North Platte|606|41.12,-100.77
Noord|2397|12.57,-70.03
Rolling Meadows|113|42.08,-88.01
Licenciado Benito Juárez|389|24.66,-107.55
Canelones|1856|-34.52,-56.28
Gioia del Colle|854|40.80,16.92
Reitz|539|-27.80,28.43
Dharampur|45|20.54,73.17
Sikandarpur|102|26.04,84.05
Forquilha|122|-3.80,-40.26
Miramas|362|43.59,5.00
Carteret|914|40.58,-74.23
Carolina|343|-7.34,-47.46
Ligang|40|38.65,106.43
Ludwigsfelde|1212|52.30,13.25
Prigen|95|-7.68,112.62
Beaune|1305|47.02,4.84
Ostuni|854|40.73,17.58
Immokalee|322|26.42,-81.42
An Nimas|734|19.15,42.12
Samphanthawong|58|13.74,100.51
Nivelles|1160|50.60,4.33
Ditzingen|497|48.83,9.07
Tak|2170|16.87,99.13
Greiz|1099|50.66,12.20
Poukham Un|2240|14.36,-16.41
Thị Trấn Vân Du|371|20.15,105.73
Colorado|156|-22.84,-51.97
Heiloo|418|52.60,4.69
Srīsailain|177|16.07,78.87
Medford|31|40.82,-73.00
Amélia Rodrigues|111|-12.40,-38.76
Giarre|471|37.72,15.18
Itaporã|351|-22.08,-54.79
Haaksbergen|1333|52.16,6.74
Barki Saria|238|24.18,85.89
Adjarra|965|6.53,2.67
Salvaterra|215|-0.75,-48.52
Korostyshiv|971|50.32,29.06
Loha|13|18.94,77.12
Riverbank|79|37.74,-120.94
Cullera|382|39.17,-0.25
Mhaswad|13|17.63,74.79
Ventimiglia|519|43.79,7.61
San Juan Ixtayopan|15|19.23,-99.00
Ometepec|462|16.69,-98.40
Batangafo|2502|7.30,18.28
Samborondón|109|-1.96,-79.73
Zion|113|42.45,-87.83
Alot|148|23.76,75.56
Krolevets|982|51.55,33.38
Anastácio|351|-20.48,-55.81
Chambas|1381|22.19,-78.91
Schleswig|995|54.52,9.57
Uauá|111|-9.84,-39.48
Ibi|382|38.63,-0.57
Suryaraopeta|177|17.00,82.22
Okoa|248|3.98,11.60
Takelsa|1585|36.78,10.63
Aluva|369|10.11,76.35
Paraopeba|110|-19.27,-44.40
Yanacancha|1970|-10.67,-76.26
Plymstock|30|50.36,-4.09
Espera Feliz|110|-20.65,-41.91
Lentini|471|37.29,15.00
Nola|349|40.93,14.53
Kungälv|500|57.87,11.98
Radevormwald|317|51.20,7.36
Mambuk|1855|11.28,36.22
Medjez el Bab|1943|36.65,9.61
Grootfontein|2345|-19.57,18.10
Falkenberg|1847|56.91,12.49
As Sulayyil|74|20.46,45.58
Eaubonne|141|49.00,2.28
Brunoy|141|48.69,2.49
Ryde|30|50.73,-1.16
Kościan|559|52.09,16.65
Trotwood|346|39.80,-84.31
Pereira Barreto|14|-20.64,-51.11
Lüdinghausen|317|51.77,7.44
Areia Branca|358|-4.96,-37.14
Hastināpur|102|29.16,78.01
North Haven|1357|41.39,-72.86
Porto Franco|343|-6.34,-47.40
Monte Sião|110|-22.43,-46.57
Topoľčany|1708|48.56,18.17
Blangpidie|953|3.74,96.84
Moribabougou|1439|12.69,-7.86
Summerlin South|477|36.12,-115.33
Bandar-e Deyr|1278|27.84,51.94
Gusinoozyorsk|763|51.28,106.50
Pundong|744|-7.95,110.35
Mossuril|404|-14.97,40.66
Gyál|1836|47.38,19.22
Morrumbala|781|-17.33,35.58
Perico|1361|22.77,-81.02
Ormskirk|30|53.57,-2.88
Bra|372|44.70,7.85
Mórfou|1158|35.20,32.99
Matai|871|-8.30,31.52
Zaragoza|147|7.49,-74.87
Molins de Rei|182|41.42,2.02
Nechí|147|8.09,-74.78
Sōmēshvara|33|12.80,74.86
Cachoeira do Arari|215|-1.01,-48.96
Mahwah|914|41.09,-74.14
Nanling|48|22.71,100.00
Kalachinsk|281|55.05,74.58
Andenne|1160|50.49,5.10
Chak One Hundred Twenty Nine Left|11|30.43,73.05
Pacode|64|8.34,77.21
Alto Alegre do Maranhão|343|-4.21,-44.45
Xingdaohu|47|21.71,109.13
Abay|1063|41.35,68.95
Pando|1856|-34.72,-55.96
Jakobsberg|210|59.42,17.84
Loma Linda|79|34.05,-117.26
Peekskill|31|41.29,-73.92
Jacareacanga|215|-6.22,-57.75
Keystone|322|28.16,-82.62
Tegina|676|10.07,6.19
Jalapa|2334|13.92,-86.12
Castellar del Vallès|182|41.62,2.08
Tucaní|879|8.97,-71.27
Baldwin|31|40.66,-73.61
Laje|111|-13.18,-39.42
Buritis|110|-15.62,-46.42
Kourou|1944|5.16,-52.64
Yanggu|814|38.11,127.99
Independência|122|-5.40,-40.31
Icod de los Vinos|739|28.37,-16.71
Pāppākurichchi|64|10.81,78.75
Abou el Hassan|1234|36.42,1.20
Zaragoza|1636|14.65,-90.89
Morinda|191|30.79,76.50
Golborne|30|53.48,-2.60
Grimstad|1530|58.34,8.59
Nakashibetsu|154|43.55,144.97
Kristiansund|2047|63.11,7.73
Tosya|1475|41.02,34.04
Fairfax|644|38.85,-77.31
Ongwediva|2187|-17.77,15.77
Maywood|113|41.88,-87.84
Qifţ|630|26.00,32.82
Gōtsuchō|1144|35.01,132.23
Ban Khlong Bang Bon|58|13.64,100.38
Jequitinhonha|110|-16.43,-41.00
Sebastian|322|27.82,-80.47
Verl|317|51.88,8.52
La Gomera|1318|14.08,-91.05
Waal|608|6.89,46.22
Gedeb|608|9.57,43.18
Zhuojiacun|1554|22.16,113.56
Badou|1758|7.58,0.60
Itigi|1050|-5.70,34.48
Ruaha|623|-7.66,36.98
Butaleja|1563|0.91,33.95
Anaka|1237|2.60,31.95
Jalolquduq|414|40.69,72.61
Chinobod|414|40.88,71.97
Caazapá|2503|-26.20,-56.37
Kogota-ekimae|298|38.53,141.07
Pawgan|68|16.91,96.10
East Gwillimbury|103|44.10,-79.44
Diu|1629|20.71,70.98
Cumaribo|2504|4.45,-69.80
Candelaria|123|3.41,-76.35
Alotenango|2146|14.49,-90.80
Setakamachi-takayanagi|194|33.15,130.47
Nabīnagar|183|24.61,84.13
Patarrá|810|9.88,-84.04
San Miguel el Alto|219|21.03,-102.40
Gornji Milanovac|253|44.03,20.46
Jardim|351|-21.48,-56.14
Moineşti|1412|46.48,26.49
Olching|213|48.20,11.33
Hisor|2149|38.53,68.55
Mỹ Lại|922|15.19,108.89
Mỹ Khê|922|15.15,108.90
Dīnānagar|191|32.14,75.47
Ōtsuki|1196|35.62,138.97
Laranjeiras|455|-10.81,-37.17
Capivari de Baixo|456|-28.44,-48.96
Ekondo Titi|1072|4.60,9.04
Gosforth|30|55.00,-1.62
Holt|475|42.64,-84.52
Muscatine|1115|41.42,-91.04
Ishiki|129|34.80,137.02
Kyonpyaw|1035|17.30,95.20
Ibiapina|122|-3.92,-40.89
Yūsuf aṣ-Ṣiddīq|576|29.39,30.56
Elk River|697|45.30,-93.57
Rock Springs|1904|41.59,-109.20
Embarcación|573|-23.21,-64.10
Morombe|1233|-21.74,43.36
Golden Gate|322|26.19,-81.70
São Gonçalo do Sapucaí|110|-21.89,-45.60
Bom Jesus de Goiás|208|-18.22,-49.73
Arhribs|1590|36.79,4.31
Nasu|577|37.04,140.09
Svay Rieng|2177|11.09,105.80
Ntcheu|294|-14.82,34.64
Wil|1794|47.46,9.05
Chios|2419|38.37,26.14
Elubo|732|5.29,-2.77
Davlekanovo|293|54.22,55.03
Corsicana|131|32.10,-96.47
Khashuri|2201|42.00,43.60
Scottburgh|87|-30.29,30.75
Chaves|215|-0.16,-49.99
Ābdānān|1389|32.99,47.42
Sabanagrande|370|13.81,-87.26
Yên Phụ|34|21.03,105.83
Changdao|72|34.20,105.34
Starnberg|213|48.00,11.34
Miahuatlán de Porfirio Díaz|988|16.33,-96.60
Ruvo di Puglia|854|41.12,16.48
Nha Bích|254|11.49,106.69
Huntingdon|30|52.33,-0.19
Villeparisis|141|48.94,2.61
São João da Ponte|110|-15.93,-44.01
Belo Oriente|110|-19.22,-42.48
Haenam|928|34.57,126.60
Hialeah Gardens|322|25.87,-80.32
Waverly|475|42.74,-84.62
Xingfeng|72|34.86,105.84
Umbaúba|455|-11.38,-37.66
Yufengshan|1|29.72,106.72
Fânzeres|994|41.17,-8.53
Pinheiros|574|-18.37,-40.21
Hunt Valley|517|39.50,-76.64
Itsoseng|746|-26.08,25.88
Sudbury|30|52.04,0.73
Māyābandar|1555|12.91,92.90
Quatro Barras|156|-25.37,-49.08
São João do Paraíso|110|-15.31,-42.01
Buritizeiro|110|-17.35,-44.96
Kaikalapettai|64|13.02,80.12
Sonneberg|1099|50.36,11.17
Fuquay-Varina|347|35.58,-78.80
Boriziny|2219|-15.55,47.67
Pompei|349|40.75,14.50
Shendi|2051|10.64,36.95
Bāzpur|571|29.15,79.11
Belo sur Tsiribihina|1998|-19.70,44.55
Kamwenge|1090|0.19,30.45
Fountain Hills|188|33.61,-111.72
Brotas|14|-22.28,-48.13
Guanba|1|28.80,106.81
Kalianget|95|-7.05,113.94
Miano|349|40.89,14.25
Champlin|697|45.19,-93.40
South Portland Gardens|1883|43.64,-70.32
Mamburao|1082|13.22,120.60
Lebedyn|982|50.58,34.48
Isebania|1835|-1.23,34.46
Kahramankazan|84|40.23,32.68
Puerto San José|1318|13.92,-90.82
Brockville|103|44.59,-75.69
Centerville|346|39.63,-84.16
Casa Santa|471|38.03,12.55
Macaparana|187|-7.55,-35.45
Iraquara|111|-12.25,-41.62
Borne|1333|52.30,6.75
Strathroy|103|42.96,-81.62
Kelkit|2242|40.13,39.43
Agats|1533|-5.55,138.14
Linfeng|1|29.89,107.22
Freudenstadt|497|48.47,8.41
Karumāndi Chellipālaiyam|64|11.30,77.59
Poço Verde|455|-10.71,-38.18
Yauri|669|-14.79,-71.41
Jawor|449|51.05,16.19
Miranda do Norte|343|-3.57,-44.58
Dalsingh Sarai|183|25.67,85.84
Makronia|148|23.85,78.80
Mosopa|2118|-24.77,25.42
Zhanhe|48|26.86,100.91
Sliedrecht|364|51.82,4.78
Luhe|72|34.01,105.34
Batang|1|29.84,106.29
Sāvantvādi|13|15.90,73.82
Longowal|191|30.20,75.68
Bloomington|79|34.07,-117.40
Pazarcık|738|37.49,37.30
Oadby|30|52.61,-1.08
Kyangwali Refugee Camp|1090|1.19,30.78
Yurécuaro|416|20.34,-102.28
Vīrakeralam|64|11.01,76.91
Bainbridge Island|399|47.63,-122.52
San Giovanni a Teduccio|349|40.84,14.31
São João|187|-8.88,-36.37
Kitahama|796|35.17,135.92
Nizhniy Lomov|568|53.53,43.68
Oupoyo|729|5.56,-6.59
Droitwich|30|52.27,-2.15
Cruzeiro do Oeste|156|-23.79,-53.07
Cajuru|14|-21.28,-47.30
Montfermeil|141|48.90,2.58
Carambeí|156|-24.95,-50.12
Rossano Stazione|1221|39.60,16.63
Ciudad Serdán|180|18.99,-97.45
Dok Kham Tai|2505|19.16,99.99
Rădăuți|1727|47.85,25.92
Morrisville|347|35.82,-78.83
Marshall|131|32.54,-94.37
Squamish|459|49.70,-123.16
Döbeln|530|51.12,13.11
Reoti|102|25.85,84.38
Pādiyanallūr|64|13.20,80.18
Nāsriganj|183|25.05,84.33
Watertown|534|43.19,-88.73
Veinticinco de Mayo|514|-35.43,-60.17
Le Robert|1687|14.68,-60.94
Carandaí|110|-20.95,-43.81
Emet|1211|39.34,29.26
Kernersville|347|36.12,-80.07
Fatehganj West|102|28.47,79.31
Weingarten|497|47.81,9.64
New Lynn|203|-36.91,174.69
Şarkışla|968|39.35,36.41
Nansang|1200|20.89,97.72
Sadalgi|33|16.56,74.53
Castricum|418|52.55,4.67
Nasrullāhganj|148|22.68,77.27
Sarjamda|238|22.75,86.23
Makongolosi|554|-8.40,33.15
Ituango|147|7.17,-75.76
Lubliniec|901|50.67,18.68
Al Ḩirāk|1630|32.75,36.31
Djidja|1523|7.34,1.93
Hajdúszoboszló|1151|47.45,21.40
Altea|382|38.60,-0.05
Dunaharaszti|1836|47.35,19.10
Monteros|547|-27.17,-65.50
Providenciales|2506|21.78,-72.25
Dickinson|1518|46.88,-102.79
Sbeitla|1725|35.23,9.12
Klouékanmè|2209|6.98,1.84
Narakal|369|10.04,76.22
Sora|130|41.72,13.61
Motozintla de Mendoza|503|15.36,-92.25
Old Bridge|914|40.41,-74.37
Qualiano|349|40.92,14.15
Ngemplak|179|-7.55,110.72
Old Shinyanga|645|-3.55,33.40
Troitskaya|1283|43.31,44.98
Raychikhinsk|1071|49.80,129.40
Xilembene|1329|-24.69,33.26
Palayan City|607|15.54,121.08
Gherla|903|47.03,23.92
Calw|497|48.71,8.74
Lalgudi|64|10.87,78.82
Ferizli|902|40.94,30.49
San Pedro del Pinatar|621|37.84,-0.79
Río Cauto|1189|20.56,-76.92
San Pedro|868|-26.62,-54.11
Al-Barka|252|6.49,122.18
Bezenchuk|283|52.98,49.43
Ulundurpet|64|11.69,79.29
Gonubie|305|-32.94,28.01
Comăneşti|1412|46.42,26.44
Lālganj|102|25.93,81.70
Pout|851|14.77,-17.06
Malakpur Kohi Rangpur|18|28.54,77.12
Teocaltiche|219|21.43,-102.57
Sèvres|141|48.82,2.22
Nivāri|148|25.35,78.80
Wipperfürth|317|51.12,7.40
M’Batto|1433|6.47,-4.36
Fougères|1061|48.35,-1.20
Mkoani|2057|-5.37,39.65
Guidan Roumdji|762|13.66,6.70
Mgandu|1050|-5.95,34.13
Vypīn|369|9.97,76.25
Gaigeturi|604|33.46,126.32
Fort Washington|517|38.71,-77.02
Khromtau|592|50.25,58.44
Aurora|122|-6.94,-38.97
Tía Juana|174|10.26,-71.36
Purépero de Echáiz|416|19.91,-102.01
Lumezzane|235|45.65,10.26
Lanyang|97|19.46,109.66
Spinea-Orgnano|978|45.49,12.15
Ammanford|752|51.79,-3.99
Muluppilagadu|369|11.80,75.45
Ouerdanine|1658|35.69,10.68
San Fernando|333|10.16,123.71
Yate|30|51.54,-2.42
Alwaye|369|10.11,76.35
Tisaiyanvilai|64|8.34,77.87
Dinuba|79|36.54,-119.39
‘Alem T’ēna|638|8.30,38.95
Estoril|579|38.71,-9.40
Dokolo|1237|1.90,33.18
Chinoz|1194|40.94,68.76
Carnaxide|579|38.73,-9.25
Marcinelle|1160|50.39,4.44
Boshkengash|447|38.47,68.81
Lensk|1041|60.72,114.93
Tānsen|1179|27.87,83.55
Araya|705|10.58,-64.26
Barstow|79|34.90,-117.02
Droylsden|30|53.48,-2.15
Macas|2507|-2.31,-78.12
Sovetskiy|877|61.36,63.58
Comonfort|197|20.72,-100.76
Buôn Trấp|663|12.48,108.03
Srīkandamangalam|369|9.66,76.36
Yershov|374|51.36,48.27
Fairland|517|39.08,-76.96
Jiuhe|48|26.76,99.99
Bishopbriggs|489|55.91,-4.22
Limbach-Oberfrohna|530|50.86,12.76
White Rock|459|49.02,-122.80
Olenegorsk|804|68.14,33.25
Dalyoni Bolo|934|39.75,69.00
Nanfeng|97|19.41,109.55
Kutiatodu|369|9.80,76.33
Orleans|456|-28.36,-49.29
Pipri|13|20.79,78.59
Putignano|854|40.85,17.12
Fujia|72|33.82,105.95
Natham|64|10.23,78.23
Bonito|351|-21.12,-56.48
Brookings|1259|44.31,-96.80
Unnamalaikadai|64|8.30,77.24
Penugonda|177|16.65,81.75
Poggioreale|349|40.87,14.29
Blue Island|113|41.66,-87.68
Faribault|697|44.29,-93.27
Castaños|421|26.79,-101.43
Chestnut Hill|466|42.33,-71.17
Balod|315|20.73,81.21
Porto de Mós|1848|37.09,-8.68
Skawina|385|49.98,19.83
Itaocara|43|-21.67,-42.08
Baileys Crossroads|644|38.85,-77.13
Groß-Gerau|469|49.92,8.48
Arbroath|489|56.56,-2.59
Mariāni|334|26.66,94.32
Banko|1537|10.72,-10.72
Semi|965|6.37,2.62
Saint-Pol-sur-Mer|1029|51.03,2.34
Qadian|191|31.82,75.38
Painkulam|64|8.26,77.17
Nova Zagora|1732|42.48,26.02
Caicara|474|9.82,-63.61
Ying’awati|75|37.30,79.83
Bogotol|299|56.20,89.53
Musselburgh|489|55.94,-3.05
Allende|670|18.15,-94.39
Dudinka|299|69.41,86.18
Tadotsu|689|34.27,133.75
Ōkawara|298|38.05,140.73
Pruszcz Gdański|605|54.26,18.64
Songwa|645|-3.52,33.52
Eagle|1039|43.70,-116.35
Santa Gertrudes|14|-22.46,-47.53
Maintirano|1976|-18.06,44.03
Gaoqiao|1|31.37,108.24
Aguada de Pasajeros|1206|22.39,-80.85
Szentendre|1836|47.67,19.08
Sidi Ifni|436|29.38,-10.17
Ikedachō|955|34.03,133.81
Norland|322|25.95,-80.21
Bathgate|489|55.90,-3.64
Ivrea|372|45.47,7.88
Nara|1439|15.17,-7.29
Prāntij|45|23.44,72.84
Belleville|729|6.18,-6.91
Belleville|682|6.87,-6.85
Oupeye|1160|50.71,5.65
Tash-Kumyr|1489|41.35,72.22
Shoham|947|32.00,34.95
Namsa|479|35.93,127.05
Kayar|851|14.92,-17.12
Trucuk|179|-7.72,110.66
Kulgam|229|33.64,75.02
Scotch Plains|914|40.66,-74.39
Alamaiti|75|38.58,77.48
Semikarakorsk|290|47.52,40.81
Steenbergen|1038|51.58,4.32
Kyeintali|1228|18.01,94.49
Garopaba|456|-28.02,-48.61
Chinnūr|42|18.86,79.80
San Jacinto|344|9.83,-75.12
Jaleshwar|951|26.65,85.80
La Madeleine|1029|50.65,3.08
Katheru|177|17.04,81.78
Lyskovo|257|56.03,45.04
San Ignacio de Velasco|167|-16.38,-60.96
Oud-Beijerland|364|51.82,4.41
Raahe|1105|64.68,24.48
Daruba|1121|2.05,128.29
Matsuura|702|33.34,129.70
Mairwa|183|26.23,84.16
Hanworth|30|51.43,-0.38
Chrudim|1696|49.95,15.80
Tacoronte|739|28.48,-16.41
Bogo|333|11.05,124.01
Tamandaré|187|-8.76,-35.10
Todaraisingh|94|26.02,75.48
Balik Pulau|1065|5.35,100.24
Glenville|346|41.53,-81.62
Nazca|913|-14.83,-74.94
Pokaran|94|26.92,71.92
Selouane|556|35.07,-2.94
Juan José Ríos|389|25.76,-108.82
Malema|404|-14.95,37.42
Seriate|235|45.69,9.72
Karatina|1762|-0.48,37.13
Lazarevac|253|44.39,20.26
Al Bayāḑīyah|679|25.66,32.64
Princesa Isabel|383|-7.74,-37.99
Teloloapan|462|18.37,-99.87
El Cerrito|79|37.92,-122.31
Santa Cruz de El Seibo|2508|18.76,-69.04
Wondelgem|563|51.09,3.71
Bambuí|110|-20.01,-45.98
Asia|620|9.55,122.52
Whitefield|30|53.55,-2.30
Aguié|762|13.51,7.78
Damongo|2465|9.08,-1.82
Kax|75|43.64,81.87
Sidi Abdelli|1249|35.07,-1.14
Gif-sur-Yvette|141|48.68,2.13
Kūmher|94|27.32,77.37
Tabay|879|8.63,-71.08
São Miguel|358|-6.21,-38.50
Dioïla|1439|12.49,-6.80
Mojoagung|95|-7.57,112.35
Xinlin|22|51.67,124.40
Corinto|110|-18.38,-44.46
San Carlos|599|8.80,-75.70
Brandon|1332|32.27,-89.99
Ağdaş|2509|40.65,47.47
Sreekaryam|369|8.55,76.92
Pānchla|65|22.54,88.14
Al Kiswah|1558|33.36,36.24
Tallkayf|184|36.49,43.12
Funehikimachi-funehiki|769|37.45,140.58
San Martín de los Andes|1051|-40.16,-71.35
Paiporta|382|39.43,-0.42
Kiomboi|1050|-4.27,34.37
Mudkhed|13|19.16,77.50
Ogōri-shimogō|961|34.10,131.40
Shivpur Charcha|315|23.33,82.53
Los Barrios|444|36.18,-5.49
Wu Kai Sha|596|22.43,114.24
Pinhal Novo|1520|38.63,-8.91
Ban Bueng|1098|13.31,101.11
Pisochyn|231|49.95,36.10
Derby|719|37.55,-97.27
Lobeda|1099|50.90,11.60
Rouyn-Noranda|173|48.24,-79.02
Bègles|963|44.81,-0.55
Oltu|407|40.54,41.99
Kaniv|949|49.75,31.47
Mojuí dos Campos|215|-2.68,-54.64
San Martín Cuautlalpan|189|19.27,-98.83
‘Alem Ketema|627|10.08,39.03
Muang Sing|2510|21.19,101.15
Harappa|11|30.63,72.87
L’govskiy|650|51.63,35.28
Jhīnjhak|102|26.56,79.73
Manjakandriana|237|-18.92,47.80
Pethāpur|45|23.26,72.67
Malpe|33|13.35,74.70
Portlaoise|318|53.03,-7.30
Birūr|33|13.60,75.97
Koło|559|52.20,18.64
Graham|399|47.05,-122.29
Copertino|854|40.27,18.05
Overijse|563|50.77,4.53
Maghār|1783|32.89,35.41
Mosta|2367|35.91,14.43
Bartoszyce|1267|54.25,20.81
Gobō|745|33.88,135.17
La Paz Centro|1370|12.34,-86.68
Mikuni|970|36.21,136.15
Hadyach|920|50.37,34.00
Carmo do Cajuru|110|-20.18,-44.77
Assaré|122|-6.87,-39.88
Māndal|94|25.44,74.57
Francisco Sá|110|-16.48,-43.49
Ilchester|517|39.23,-76.79
Ząbki|178|52.29,21.11
Shīshgarh|102|28.73,79.31
San José Iturbide|197|21.00,-100.39
Kuchera|94|26.99,73.97
Bayonet Point|322|28.33,-82.68
Bontoc|938|17.09,120.98
Podunajské Biskupice|677|48.13,17.21
Pattiyūrgrāmam|369|9.18,76.50
Easton|466|42.02,-71.13
Lofthouse|30|53.73,-1.50
Sakran|201|25.06,66.96
Mégara|457|37.99,23.34
Loves Park|113|42.32,-89.06
Jiaoshi|1|29.72,107.60
Sevilimedu|64|12.81,79.69
Avon Lake|346|41.51,-82.03
Nocera Superiore|349|40.74,14.67
Sanzhi|76|25.26,121.50
San Lorenzo|79|37.67,-122.13
Pawni|13|20.79,79.64
Al Ghurayfah|2343|26.52,13.01
Báishí Zhèn|1|30.32,107.88
Mānesar|232|28.35,76.94
Morton Grove|113|42.04,-87.78
Bulle|2252|46.62,7.06
Gjirokastër|2511|40.08,20.14
Penarth|752|51.44,-3.17
Kingston|31|41.93,-74.00
Nikaho|863|39.27,139.94
Laukkai|1200|23.70,98.76
Yugawara|81|35.15,139.07
Kilindoni|962|-7.91,39.66
Chhātāpur|183|26.22,87.00
Raul Soares|110|-20.10,-42.45
Itapaci|208|-14.95,-49.55
Tūnēri|369|11.70,75.63
Pissila|1493|13.16,-0.82
Bangolo Tahouake|1025|7.04,-7.17
Ponedera|271|10.64,-74.75
Urmar|191|31.68,75.64
Belper|30|53.02,-1.48
McDonough|584|33.45,-84.15
Romulus|475|42.22,-83.40
Ronnenberg|580|52.32,9.66
Douako|1089|9.73,-10.18
Lonar|13|19.99,76.52
Wangpu|72|35.06,105.44
Kabanovo|1027|55.75,38.94
Rosemount|697|44.74,-93.13
Santa Rosa de Viterbo|14|-21.47,-47.36
Hailsham|30|50.86,0.26
Manglai|75|37.28,79.68
Pugalūr|64|11.07,78.02
Ibirapitanga|111|-14.16,-39.37
Rāmtek|13|21.40,79.33
Metahāra|638|8.90,39.92
Ḩalfāyā|631|35.26,36.61
Visby|2512|57.64,18.30
María la Baja|344|9.98,-75.30
Dejvice|282|50.10,14.39
Luninyets|792|52.25,26.80
Ottaviano|349|40.85,14.48
Xiaying|27|37.04,119.48
Gālīkesh|1016|37.27,55.43
Kamalasai|2016|16.34,103.58
Pindoretama|122|-4.03,-38.30
Marikana|746|-25.70,27.47
Northwest One|440|38.90,-77.01
Ban Talat Nua|1766|7.88,98.39
Maldon|30|51.73,0.67
Mansfield|466|42.03,-71.22
Weilheim|213|47.84,11.15
Monte Estoril|579|38.71,-9.41
Fedorovskiy|877|61.61,73.71
Laḩij|2513|13.06,44.88
Pedro Carbo|109|-1.82,-80.23
Sobue|129|35.25,136.72
Guibéroua|927|6.24,-6.17
Lermontov|664|44.11,42.98
Havlíčkův Brod|2081|49.61,15.58
Cesano Boscone|235|45.44,9.09
Caniço|1588|32.65,-16.84
Takahata|1006|38.00,140.19
Eloise|322|27.99,-81.74
Laguna Beach|79|33.54,-117.78
Geretsried|213|47.86,11.48
Monoharpur|65|22.11,88.08
Ciudad Bolívar|147|5.85,-76.03
El Palmar|621|37.94,-1.16
Koster|746|-25.86,26.90
Ikeno|708|35.43,136.58
Baza|444|37.49,-2.77
Zwevegem|563|50.81,3.34
La Prairie|173|45.42,-73.50
thị xã Quảng Trị|1281|16.75,107.18
Bellview|322|30.46,-87.31
Hopin|1673|24.99,96.53
Forécariah|1184|9.43,-13.09
Pinillos|344|8.92,-74.47
Iharan̈a|1695|-13.35,50.00
Sangerhausen|1021|51.47,11.30
San Marcos|2311|11.91,-86.20
Injambakkam|64|12.92,80.25
Hodonín|706|48.85,17.13
Prudnik|1458|50.32,17.57
Manoa|780|21.32,-157.80
Avellaneda|337|-29.12,-59.66
El Masnou|182|41.48,2.32
Salah Bey|998|35.85,5.29
Panelas|187|-8.66,-36.01
Chok Chai|1467|14.73,102.17
Deneysville|539|-26.89,28.10
Mandāwa|94|28.06,75.15
Bagnoli|349|40.81,14.17
Srimangal|1036|24.31,91.73
Cahors|582|44.45,1.44
Formby|30|53.56,-3.07
Yesagyo|1465|21.63,95.25
Mahārājpur|148|25.02,79.73
Kościerzyna|605|54.12,17.98
Calp|382|38.64,0.04
Burnham-on-Sea|30|51.24,-3.00
Shirahama|745|33.68,135.35
Teotihuacán de Arista|189|19.69,-98.86
Berehove|1304|48.21,22.64
Collipulli|1034|-37.95,-72.43
Soygaon|13|20.60,75.62
Guelendeng|1919|10.92,15.55
Alhaurín el Grande|444|36.64,-4.69
Kalānaur|232|28.83,76.40
Terrytown|760|29.91,-90.03
Abū Zabad|1577|12.35,29.25
Chitrakoot Dham|102|25.21,80.92
Capinzal|456|-27.34,-51.61
Librazhd|1614|41.18,20.32
Ron|33|15.70,75.73
Mangere|203|-36.97,174.80
Ḩājjīābād|777|28.31,55.90
Millau|582|44.10,3.08
Hazebrouck|1029|50.72,2.54
Ladang Seri Kundang|380|3.29,101.52
Tamboril|275|19.49,-70.61
Shurugwi|1313|-19.67,30.01
Ixtlán del Río|813|21.04,-104.37
Graneros|1118|-34.07,-70.73
Olesa de Montserrat|182|41.54,1.89
Nebaj|1384|15.41,-91.15
Ekeren|563|51.28,4.42
Nova Petrópolis|217|-29.38,-51.11
Gēdo|638|9.02,37.45
Tonota|2008|-21.44,27.46
Bāgluṅ|506|28.27,83.60
Damnoen Saduak|1509|13.52,99.95
Mwadui|645|-3.55,33.60
Vengattūr|64|13.10,79.93
Pekan Nenas|367|1.51,103.51
Osa|326|57.28,55.46
Piastów|178|52.18,20.84
Peringat|528|6.03,102.28
Allada|737|6.67,2.15
Aldeias Altas|343|-4.63,-43.47
Selargius|1352|39.26,9.16
Nāyanakulam|64|9.96,78.14
Broadstairs|30|51.36,1.44
Katrineholm|1879|59.00,16.21
An Nūbārīyah|846|30.67,30.07
Bewar|102|27.22,79.30
Heverlee|563|50.86,4.70
Tam Giang|1067|8.80,105.18
Marampilly|369|10.11,76.44
Pishukan|201|25.12,62.07
Crestview|322|30.76,-86.57
Keene|1566|42.93,-72.28
Ndali|983|9.86,2.72
Lihe|1|30.82,108.26
Sete Rios|579|38.74,-9.16
Niamtougou|1591|9.77,1.11
Estácio|43|-22.92,-43.20
Greenwood|1379|34.20,-82.16
Villa Gesell|514|-37.26,-56.97
Schoemansdal|747|-25.71,31.51
Calimete|1361|22.53,-80.91
Kroya|179|-7.63,109.25
Dubăsari|1317|47.27,29.17
Al Mash‘ilīyah|589|17.76,44.47
Od|45|22.62,73.12
Pontinha|579|38.77,-9.20
Divichibazar|2514|41.20,48.99
Tapa|191|30.30,75.37
Bilthoven|743|52.13,5.20
Mine|961|34.19,131.22
Bandar Tun Razak|548|2.90,102.89
São João de Pirabas|215|-0.77,-47.18
Santo Antônio de Posse|14|-22.61,-46.92
Pallandri|426|33.72,73.68
Loanda|156|-22.92,-53.14
Kozyatyn|807|49.72,28.84
Motul|273|21.10,-89.28
Ängelholm|761|56.24,12.86
Gallup|532|35.53,-108.74
Coreaú|122|-3.55,-40.66
Schijndel|1038|51.62,5.43
Senador Guiomard|687|-10.15,-67.74
Turabah|63|21.21,41.63
Vaikam|369|9.75,76.40
Sobradinho|111|-9.47,-40.80
South Old Bridge|914|40.41,-74.35
Biankouma|1025|7.74,-7.61
Káto Polemídia|1331|34.70,32.99
Cambre|887|43.29,-8.35
Duncan|446|34.50,-97.96
Fabriano|1688|43.34,12.90
Tecumseh|103|42.32,-82.88
Kērkandi|64|11.37,76.75
Beersel|563|50.77,4.30
San Sebastiano|235|45.65,10.26
Macomia|1049|-12.25,40.12
Świebodzice|449|50.86,16.32
Colachel|64|8.18,77.26
Bissāu|94|28.25,75.08
Sāhibganj|183|26.31,84.93
Nuenen|1038|51.47,5.55
Tatsuno-kita|755|34.60,135.69
Chiffa|818|36.46,2.74
Sisophon|1626|13.59,102.97
Tata|1895|47.65,18.32
Santa Fe de Antioquia|147|6.56,-75.83
Mabéhiri|729|5.67,-6.42
Ah Lel|68|16.92,96.06
Grande-Synthe|1029|51.02,2.30
Culion|1082|11.89,120.02
Cambará|156|-23.05,-50.07
Cessnock|51|-32.83,151.36
Griffin|584|33.25,-84.26
Sucre|924|8.81,-74.72
Sibaté|465|4.49,-74.26
Loandjili|310|-4.76,11.86
Gobēsa|638|7.62,39.50
Wegeda|627|11.22,38.36
Opit|1237|2.61,32.48
Karmāla|13|18.41,75.19
Dolton|113|41.64,-87.61
Muggiò|235|45.59,9.23
Pfaffenhofen an der Ilm|213|48.53,11.51
Feira Grande|311|-9.90,-36.68
Tharangambadi|64|11.03,79.85
Al Mishkhāb|610|31.80,44.49
Biancavilla|471|37.64,14.87
Tcholliré|1751|8.40,14.17
Zeribet el Oued|1139|34.68,6.51
Judibana|1010|11.76,-70.18
Staßfurt|1021|51.85,11.59
Shirahamachō-usazakiminami|209|34.78,134.72
Kiên Hải|633|9.97,104.85
‘Ālī Shahr|1278|28.93,51.07
Marki|178|52.32,21.10
Nadodrze|449|51.13,17.03
Webster Groves|616|38.59,-90.36
Awgu|336|6.07,7.48
Yanacancha|1174|-10.24,-76.65
Ponteareas|887|42.17,-8.50
Putten|1238|52.26,5.61
Columbus|1332|33.50,-88.43
Conceição do Mato Dentro|110|-19.04,-43.42
Hinakallu|33|12.33,76.60
Mudanya|91|40.38,28.88
Thiruvankulam|369|9.95,76.37
Uenohara|1196|35.62,139.12
Mu’er|1|29.81,106.64
Tiruverumbūr|64|10.79,78.77
Kudachi|33|16.63,74.85
Redhill|747|-26.26,30.83
Ribas do Rio Pardo|351|-20.44,-53.76
Jesús del Monte|189|19.38,-99.29
Denison|131|33.76,-96.54
Taesal-li|461|36.97,126.45
Riedstadt|469|49.83,8.50
Waw|1020|17.48,96.68
Seondha|148|26.15,78.78
Quedlinburg|1021|51.79,11.15
Greytown|87|-29.06,30.59
Masis|2515|40.07,44.44
Kerrville|131|30.05,-99.14
La Valette-du-Var|362|43.14,5.98
Brody|325|50.09,25.15
Pooler|584|32.12,-81.25
Mequon|534|43.22,-88.03
Kurduvādi|13|18.09,75.42
Vicksburg|1332|32.35,-90.88
Mattigiri|64|12.70,77.81
Governador Nunes Freire|343|-2.13,-45.89
Glostrup|285|55.67,12.40
Alvarado|670|18.77,-95.76
Wright|322|30.46,-86.64
Quissamã|43|-22.11,-41.47
Vel’sk|782|61.07,42.10
Zacualtipán|981|20.65,-98.65
Lalganj|102|25.80,83.00
Heanor|30|53.01,-1.35
Palm City|322|27.17,-80.27
Polasara|267|19.69,84.81
Cooper's Camp|65|23.17,88.59
Vänersborg|500|58.38,12.32
Middleborough|466|41.89,-70.91
Iroopara|369|8.61,76.91
Larvik|1913|59.05,10.04
Trångsund|210|59.23,18.13
San Jorge Pueblo Nuevo|189|19.25,-99.63
Igaraçu do Tietê|14|-22.51,-48.56
Arnold|517|39.03,-76.50
Bad Soden am Taunus|469|50.14,8.50
Hacıqabul|2516|40.04,48.94
Gongmen|72|34.94,106.30
Guanlong|4|22.59,113.94
Massawa|2517|15.61,39.47
Kele|638|6.08,38.03
La Mornaghia|1743|36.76,10.02
Tearce|2518|42.08,21.05
Oxkutzkab|273|20.31,-89.42
Isla Vista|79|34.41,-119.86
Moulins|572|46.56,3.33
Dampit|95|-8.21,112.75
Annaberg-Buchholz|530|50.58,13.01
Vero Beach South|322|27.62,-80.41
Björlanda|500|57.77,11.83
Ringsted|2041|55.44,11.79
Nakūr|102|29.92,77.30
Narasingapuram|64|11.60,78.58
Van Buren|1148|35.44,-94.35
East Peoria|113|40.67,-89.58
Palmira|1206|22.24,-80.39
Mont-Saint-Aignan|1210|49.46,1.09
Zafarwal|11|32.34,74.90
Landover|517|38.93,-76.90
Stadthagen|580|52.32,9.20
Kampung Tanjung Minyak|520|2.27,102.20
Palwal Rural|232|28.15,77.35
Windham|1357|41.70,-72.16
Al Finţās|480|29.17,48.12
Pinamungahan|333|10.27,123.58
Pallikonda|64|12.91,78.94
Piteå|1781|65.32,21.48
Wudil|59|11.81,8.84
Lütgendortmund|317|51.50,7.35
Jurm|2171|36.86,70.83
Jacksonville Beach|322|30.29,-81.39
Yakınca|412|38.31,38.24
Sehnde|580|52.31,9.97
Asifābād|42|19.36,79.28
Bungo-Takada-shi|614|33.56,131.45
Chapeltown|30|53.47,-1.47
Dom Pedro|343|-5.04,-44.44
Voinjama|2379|8.42,-9.75
Keetmanshoop|2519|-26.58,18.13
Akdağmadeni|1700|39.66,35.88
Pīpri|13|19.79,75.54
Belovodskoye|1837|42.83,74.11
Indargarh|148|25.91,78.56
Tochio-honchō|393|37.48,139.00
Mansalay|1082|12.52,121.44
Solon|346|41.39,-81.44
maalot Tarshīhā|1783|33.02,35.27
Truro|30|50.27,-5.05
Sivagiri|64|9.34,77.43
Chantilly|644|38.89,-77.43
Lintan Chengguanzhen|72|34.69,103.35
H̱ura|1057|31.30,34.94
Vadakkanandal|64|11.78,78.84
Cabricán|1225|15.07,-91.65
Monte Alegre|358|-6.07,-35.33
Bataguassu|351|-21.71,-52.42
Montilla|444|37.59,-4.64
Ancharakandy|369|11.88,75.49
Siófok|1914|46.90,18.06
Nangomba|1392|-10.90,38.50
Candler-McAfee|584|33.73,-84.27
Faversham|30|51.31,0.89
Boumahra Ahmed|1504|36.46,7.51
Beloha|1860|-25.17,45.05
Sechura|486|-5.56,-80.82
Huimin|1|29.46,106.70
Chivasso|372|45.19,7.89
Quipungo|505|-14.82,14.54
Étampes|141|48.44,2.16
Carmagnola|372|44.85,7.72
Simunjan|707|1.38,110.75
Mons-en-Barœul|1029|50.63,3.12
Agde|582|43.31,3.48
Sanza Pombo|834|-7.31,16.00
Opladen|317|51.07,7.00
El Bahay|608|6.35,45.48
Arerti|2086|13.95,40.67
Ara Ali|638|5.97,41.03
Rawtenstall|30|53.70,-2.28
‘Aqrah|184|36.76,43.89
Scheveningen|364|52.10,4.28
Loon op Zand|1038|51.63,5.08
Sremčica|253|44.68,20.39
Urunda|554|-8.65,34.30
Enna|471|37.57,14.27
Kajiki|511|31.73,130.67
Cizhu|1|29.99,106.74
Botolan|607|15.29,120.02
Roselle|113|41.98,-88.08
Copiague|31|40.68,-73.40
Trikarpūr South|369|12.12,75.19
Kouri|783|12.18,-4.80
Mojtame‘-e Maskūnī-ye Nāmjū|41|35.47,51.72
Hukeri|33|16.23,74.60
Lidköping|500|58.51,13.16
Azla|309|35.55,-5.24
Otradnaya|357|44.39,41.52
Kakuma|1737|3.71,34.86
Munster|360|41.56,-87.51
Mombetsu|154|44.35,143.35
Eravur Town|1575|7.78,81.60
Bavly|261|54.40,53.25
Ladera Ranch|79|33.57,-117.64
Saint-Ouen-l'Aumône|141|49.04,2.12
Todabhim|94|26.92,76.82
Kovancılar|653|38.72,39.86
Dillenburg|469|50.74,8.29
Krychaw|776|53.72,31.71
Llíria|382|39.63,-0.60
Motomachi|154|43.83,144.10
Litherland|30|53.47,-3.00
Labuleng|72|35.20,102.52
Lebedyan’|585|53.02,39.14
Il’skiy|357|44.84,38.57
Papalotla|1723|19.17,-98.20
Mendeleyevsk|261|55.90,52.31
Pehlādpur Bāngar|18|28.75,77.08
Dooru Verinag|229|33.56,75.23
Hwacheon|814|38.11,127.71
Lisle|113|41.80,-88.07
Tiruchanur|177|13.61,79.45
Helao Nafidi|2520|-17.39,15.89
Encantado|217|-29.24,-51.87
Anak Bukit|52|1.34,103.77
İdil|1419|37.33,41.89
Paradise|1565|47.53,-52.88
Termini Imerese|471|37.98,13.70
Rodolfo Sánchez Taboada|160|31.72,-116.57
Bad Harzburg|580|51.88,10.56
Kot Samaba|11|28.55,70.47
Picnic Point-North Lynnwood|399|47.86,-122.29
East Naples|322|26.14,-81.77
Tuban|450|-8.74,115.17
Whitehaven|30|54.55,-3.58
Kanhān|13|21.23,79.24
Ṟuwandiz|193|36.61,44.52
Crystal|697|45.03,-93.36
Dixiana|1110|33.74,-86.65
Gopavaram|177|14.78,78.57
Highland|360|41.55,-87.45
Aradíppou|1832|34.95,33.59
Swinton|30|53.50,-2.35
Guihulñgan|333|10.12,123.27
Wetteren|563|51.01,3.88
Şafwān|242|30.12,47.72
Vattalkundu|64|10.16,77.76
Ardahan|2521|41.11,42.70
Machesney Park|113|42.35,-89.04
Klatovy|1202|49.40,13.30
Vertou|832|47.17,-1.47
Dhamanagar|267|20.92,86.45
Nafada|535|11.10,11.33
Hanwella Ihala|473|6.90,80.09
Kilkís|850|40.99,22.87
Dhafní|457|37.95,23.73
Dankov|585|53.25,39.14
Nagold|497|48.55,8.72
Narian-Mar|2522|67.67,53.10
Volla|349|40.87,14.34
Chrang Chamreh Muoy|199|11.63,104.89
Comrat|2523|46.29,28.66
Duderstadt|580|51.51,10.26
San Antonio de Areco|514|-34.25,-59.47
Neusäß|213|48.39,10.83
Saidpur|102|25.54,83.22
Sibbo|460|60.38,25.27
Khā̃dbāri̇̄|1018|27.38,87.21
Shahriston|934|39.77,68.81
Sheno|638|9.33,39.29
Kachīsī|638|9.60,37.83
Gīmbīcho|1199|7.45,37.63
Bukit Tambun|1065|5.27,100.46
Dar|2395|11.79,106.09
Trinidad|2524|-33.52,-56.90
Nesher|908|32.77,35.04
El ’Ayoûn|1935|15.56,-11.18
Tittagudi|64|11.41,79.12
Hamme|563|51.10,4.14
Quattromiglia|1221|39.34,16.24
Phulpur|102|25.55,82.09
Pelham|1110|33.29,-86.81
San Antonio de Cortés|392|15.12,-88.04
Lafey|1543|3.15,41.19
Kunnatnād|369|10.04,76.42
Dalmine|235|45.65,9.61
Victoria|2525|-4.62,55.46
Jharoda Mazra Burāri|18|28.73,77.21
Rivera|768|2.78,-75.26
Edineţ|2526|48.17,27.30
Ngoro|95|-7.68,112.26
Auburn|1883|44.10,-70.23
Athlone|318|53.42,-7.94
Karhula|1776|60.52,26.93
Capela do Alto|14|-23.47,-47.73
Karanjiā|267|21.76,85.97
Paranatinga|495|-14.43,-54.05
Sinngu|68|16.91,96.10
Sainte-Anne|2040|16.23,-61.38
Waltham Abbey|30|51.69,-0.00
Zambrów|884|52.99,22.24
Posillipo|349|40.81,14.20
Lincolnia|644|38.82,-77.14
Vícar|444|36.83,-2.64
Sāngaria|94|26.19,73.03
Trebišov|1073|48.63,21.72
Severskaya|357|44.85,38.68
Royton|30|53.57,-2.12
Balarāmpur|65|23.10,86.22
Arcos de Valdevez|2169|41.85,-8.42
Hennenman|539|-27.98,27.02
Aramboli|64|8.25,77.52
Tocantinópolis|864|-6.33,-47.42
Ubaidullāhganj|148|23.00,77.59
Tsumeb|2527|-19.25,17.71
El Calafate|1645|-50.34,-72.28
Forst|1212|51.74,14.64
Hollola|1495|61.00,25.50
Montgeron|141|48.71,2.45
Lubartów|809|51.46,22.61
Kingori|496|-3.28,36.98
Chitarpur|238|23.57,85.65
Dokuchayevsk|354|47.75,37.68
Walton-on-Thames|30|51.39,-0.41
Kumano|274|34.33,132.57
Zapotiltic|219|19.63,-103.42
Naraingarh|232|30.48,77.13
Río Chico|757|10.32,-65.98
Sāmbhar|94|26.91,75.19
Tixtla de Guerrero|462|17.57,-99.40
Danghara|1112|38.10,69.34
Valinda|79|34.05,-117.94
Oued el Abtal|1573|35.46,0.69
Marysville|346|40.24,-83.37
Illapel|1295|-31.63,-71.17
Wellington|30|52.70,-2.52
Vellūr|369|8.63,76.83
Fatehnagar|94|24.81,74.10
Valmiera|2528|57.54,25.43
Campo de la Cruz|271|10.38,-74.88
Igugunu|1050|-4.57,34.63
Willebroek|563|51.06,4.36
Santa Teresa|574|-19.94,-40.60
Para|729|5.52,-7.33
Kanmaki|755|34.56,135.71
Haines City|322|28.11,-81.62
Campo Verde|351|-20.42,-54.07
Kyabé|1403|9.45,18.94
Woodford Green|30|51.61,0.02
Grajewo|884|53.65,22.46
Raghunathpur|65|23.54,86.67
Artashat|2515|39.95,44.55
Wenago|1142|6.32,38.27
Rubanda|1090|-1.19,29.85
São José do Vale do Rio Preto|43|-22.15,-42.92
Columbus|606|41.43,-97.37
Pedra|187|-8.50,-36.94
Frontera|775|18.53,-92.65
Bristol|1195|41.68,-71.27
Millbrae|79|37.60,-122.39
Alcalá la Real|444|37.46,-3.92
Newberg|467|45.30,-122.97
Tashtagol|537|52.77,87.89
Atlacomulco de Fabela|189|19.80,-99.87
El Gara|82|33.28,-7.23
Tomares|444|37.37,-6.05
Maisons-Laffitte|141|48.95,2.15
Törökszentmiklós|1839|47.18,20.42
Ogre|2529|56.82,24.61
Pariyāpuram|369|11.02,75.87
Öhringen|497|49.20,9.51
Acajutla|1962|13.59,-89.83
Baravāt|522|29.07,58.40
Barro|122|-7.18,-38.78
The Crossings|322|25.67,-80.40
Ibi|1525|8.18,9.74
‘Izrā|2530|31.16,35.69
Valley Station|490|38.11,-85.87
Itambé|111|-15.24,-40.62
Morrinhos|122|-3.23,-40.12
Imi-n-Tanout|323|31.17,-8.85
Lennox|79|33.94,-118.35
East Lake-Orient Park|322|27.98,-82.38
Kafr Kannā|1783|32.75,35.34
Kasrāwad|148|22.13,75.61
Nagykőrös|1836|47.03,19.78
Lāthi|45|21.72,71.39
Takabō|955|34.13,134.53
Nefta|2267|33.87,7.88
Manuel Ojinaga|211|29.56,-104.42
Tortona|372|44.90,8.86
Droichead Nua|318|53.18,-6.80
Gunjur|1634|13.20,-16.73
Melíssia|457|38.05,23.83
Sühbaatar|2531|50.23,106.21
Undurkhaan|2532|47.32,110.66
Nový Jičín|917|49.59,18.01
Dugda|238|23.75,86.17
Tennō|863|39.90,139.97
Khirkiya|148|22.17,76.86
Seveso|235|45.65,9.14
Ghubaysh|1577|12.15,27.35
Mudgal|33|16.01,76.44
Farmington|697|44.64,-93.14
Curchorem|1607|15.26,74.11
Dunajská Streda|1932|47.99,17.61
Wilsonville|467|45.30,-122.77
Vimercate|235|45.62,9.37
Garmdarreh|225|35.75,51.07
Banqiao|1|29.51,105.95
Tràm Chim|945|10.67,105.56
Hutto|131|30.54,-97.55
Chorwād|45|21.03,70.23
Pulü|1|29.82,106.16
Le Puy-en-Velay|572|45.04,3.89
Laguna City|2029|22.31,114.23
Dabeiba|147|7.00,-76.27
Medeiros Neto|111|-17.37,-40.22
Madhira|42|16.92,80.36
Aripuanã|495|-10.18,-59.45
Kādiganpalli|64|12.52,78.21
Lerma de Villada|189|19.29,-99.51
Akaltara|315|22.02,82.43
Bondo|2348|-0.10,34.27
Kapellen|317|51.57,6.37
Bloomingdale|322|27.89,-82.25
West Odessa|131|31.84,-102.50
Inglewood-Finn Hill|399|47.72,-122.23
Ceadîr-Lunga|2523|46.06,28.83
Koz’modem’yansk|952|56.33,46.56
Tog Wajaale|613|9.60,43.34
Lengerich|317|52.19,7.86
Etmadpur|102|27.24,78.20
Bang Kho Laem|58|13.69,100.50
Takinomiya|689|34.25,133.92
Onega|782|63.91,38.10
Oak Harbor|399|48.29,-122.64
Inhapim|110|-19.55,-42.12
Le Moule|2040|16.33,-61.35
Le Petit-Quevilly|1210|49.41,1.06
Kampot|2533|10.61,104.18
Katghora|315|22.50,82.54
‘Ewa Gentry|780|21.34,-158.03
Godalming|30|51.19,-0.61
Mingda|1|30.73,107.66
Kirovgrad|216|57.43,60.06
Oak Ridge|322|28.47,-81.42
Tongyangdao|85|41.77,109.97
Rosemont|79|38.55,-121.36
Yafran|2287|32.06,12.53
Patos Fshat|1929|40.64,19.65
Erdek|1033|40.40,27.79
Kėdainiai|897|55.29,23.97
Tequixquiac|189|19.91,-99.14
Abaeté|110|-19.16,-45.45
Frederikshavn|1375|57.44,10.54
Auburn Hills|475|42.69,-83.23
Bartley Green|30|52.44,-2.00
Beihai|48|25.08,98.58
An Muileann gCearr|318|53.52,-7.34
Kone Ta La Paung|68|17.01,96.15
Meda|235|45.66,9.15
Desenzano del Garda|235|45.47,10.54
Yŏnan-ŭp|1083|37.91,126.16
Ponda|1607|15.40,74.02
Lohāra|13|20.39,78.09
Pottstown|198|40.25,-75.65
Horgen|694|47.26,8.60
Conversano|854|40.97,17.11
Llaillay|811|-32.84,-70.96
Iglesias|1352|39.31,8.54
San Mateo Otzacatipan|189|19.33,-99.60
Kadima Zoran|947|32.28,34.92
Čadca|1755|49.44,18.79
Palma di Montechiaro|471|37.19,13.77
Cumbum|177|15.58,79.11
Ostrów Mazowiecka|178|52.80,21.90
Lāma|77|21.77,92.22
Namacurra|781|-17.49,37.03
Goirle|1038|51.52,5.07
Nāḩiyat ash Shināfīyah|843|31.58,44.65
Mariano Comense|235|45.70,9.18
Mātābhānga|65|26.34,89.22
Potters Bar|30|51.69,-0.18
Gobabis|2534|-22.45,18.97
Lormont|963|44.88,-0.52
West Puente Valley|79|34.05,-117.97
Santo Tomé|793|-28.55,-56.04
Areia|383|-6.96,-35.69
Maple Heights|346|41.42,-81.57
Willoughby|346|41.64,-81.41
Novotitarovskaya|357|45.24,38.98
Benbrook|131|32.67,-97.46
Zarautz|790|43.28,-2.17
Cranford|914|40.66,-74.30
Carbonara di Bari|854|41.07,16.87
Olteniţa|2535|44.08,26.63
Bushenge|1256|-2.44,28.98
Chala|871|-7.58,31.27
Chiềng Cơi|1336|21.30,103.90
Shibao|72|34.11,105.32
Jaitāran|94|26.20,73.94
Gabiadji|729|5.02,-6.56
San Miguel Coatlinchán|189|19.45,-98.87
Kant|1837|42.89,74.85
Sarandë|1541|39.88,20.00
Garden City|31|40.73,-73.63
Chambly|173|45.45,-73.28
Zolochiv|325|49.81,24.90
Quaraí|217|-30.39,-56.45
Olivet|1383|47.86,1.90
Lajas|1206|22.41,-80.29
Isernhagen Farster Bauerschaft|580|52.47,9.84
Nizhnyaya Tura|216|58.62,59.85
Namutumba|1563|0.84,33.69
Tāoru|232|28.21,76.95
Schwetzingen|497|49.38,8.58
Fasano|854|40.84,17.36
Opoczno|478|51.38,20.28
Sliema|2367|35.91,14.50
Lehragaga|191|29.94,75.80
Jāmai|148|22.20,78.59
Saint-Nicolas|1160|50.63,5.53
Priego de Córdoba|444|37.44,-4.20
Seaford|30|50.77,0.10
Qīr Moāv|2079|31.18,35.70
Moche|304|-8.17,-79.01
Westerlo|563|51.09,4.92
Camacan|111|-15.42,-39.50
Batu Arang|380|3.32,101.47
Sholavandan|64|10.02,77.96
Pedro Meoqui|211|28.27,-105.48
Barreira|122|-4.29,-38.64
Campoalegre|768|2.68,-75.32
Valašské Meziříčí|1824|49.47,17.97
Nāgod|148|24.57,80.59
Magenta|235|45.46,8.88
Apas|333|10.34,123.90
Farmington|1107|40.98,-111.89
Khairāgarh|315|21.42,80.98
Jüchen|317|51.10,6.50
Kurikuppi|33|15.22,76.65
Wasco|113|41.94,-88.40
Ariyallur|369|11.08,75.85
Zekeriya|6|41.20,29.03
Riley Park|459|49.24,-123.09
Pukhrāyān|102|26.22,79.84
Valdagno|978|45.64,11.30
Medvedevo|952|56.63,47.80
Hastings|697|44.74,-92.85
Rāman|191|29.95,74.98
Enköping|1239|59.64,17.08
Somerset East|305|-32.72,25.59
Barbate|444|36.19,-5.92
Kahuta|11|33.59,73.39
Lalago|972|-3.45,33.95
Alfreton|30|53.10,-1.38
El Salto|219|20.33,-104.50
Letterkenny|2536|54.95,-7.73
Sirsi|102|28.64,78.64
Haren|580|52.79,7.24
Rees|317|51.76,6.40
Avon|346|41.45,-82.04
Munsha‘at Abū ‘Umar|667|30.91,32.02
Bafilo|1591|9.35,1.27
Waisai|1094|-0.24,130.51
San José del Valle|813|20.76,-105.23
Meng’a|48|22.20,100.42
Furukawa|708|36.23,137.18
Hida|708|36.24,137.17
Kampung Sedenak|367|1.71,103.53
San Francisco Zapotitlán|1784|14.59,-91.52
Reichenbach/Vogtland|530|50.62,12.30
Ozoir-la-Ferrière|141|48.77,2.67
Bankāpur|33|14.92,75.26
Gambiran Satu|95|-8.39,114.15
Sidi Rahal|82|33.48,-7.94
North Augusta|1379|33.50,-81.97
Godoli|13|17.67,74.01
Diest|563|50.99,5.05
Murayama|1006|38.47,140.41
Kamal|95|-7.17,112.72
Baswa|94|27.15,76.58
Rājmahal|238|25.05,87.83
Itinga do Maranhão|343|-4.45,-47.53
Nambol|926|24.70,93.82
Mutxamel|382|38.42,-0.45
Le Plessis-Robinson|141|48.79,2.27
Namasuba|185|0.69,32.42
Eisleben Lutherstadt|1021|51.53,11.55
Goleniów|720|53.56,14.83
Nadvirna|1032|48.64,24.57
Belaga|707|2.70,113.78
Saint-Ghislain|1160|50.45,3.82
Vikhorevka|491|56.12,101.18
Vilcún|1034|-38.67,-72.23
Sirakoro Méguétana|1439|12.56,-7.92
Guilford|1357|41.29,-72.68
Città di Castello|1503|43.47,12.24
Kaminoma|129|34.81,136.86
Gumaca|345|13.92,122.10
Cottage Lake|399|47.74,-122.08
Genç|1452|38.75,40.55
Alcobaça|111|-17.52,-39.20
Mejorada del Campo|89|40.39,-3.48
Moscavide e Portela|579|38.78,-9.10
Karakul’|919|39.53,63.83
Tulsīpur|102|27.53,82.42
Bikram|183|25.45,84.86
Trizidela do Vale|343|-4.57,-44.62
Dawan|1|30.02,106.82
Belūr|33|13.17,75.87
Sānehwāl|191|30.84,75.99
Diamantino|495|-14.41,-56.45
Sisauli|232|30.14,77.26
Mount Pearl|1565|47.52,-52.78
Corcoran|79|36.10,-119.56
General Villegas|514|-35.03,-63.01
Yuli|75|41.34,86.26
Bad Mergentheim|497|49.49,9.77
East Patchogue|31|40.77,-73.00
Gongdanglegi Kulon|95|-8.18,112.64
Voorschoten|364|52.13,4.45
Černý Most|282|50.10,14.58
Shuen Wan|933|22.47,114.21
Hornsby|51|-33.70,151.10
Caculé|111|-14.50,-42.22
Řepy|282|50.07,14.30
Lunsar|1718|8.68,-12.53
West Springfield|644|38.77,-77.22
Ladyzhyn|807|48.68,29.24
Buriti Bravo|343|-5.84,-43.83
Natagaima|562|3.62,-75.09
Cosoleacaque|670|18.00,-94.64
Kanniyākumāri|64|8.09,77.54
Porto Grande|581|0.71,-51.41
Vereshchagino|326|58.08,54.66
Otamanivka|716|48.35,39.65
Itezhi-Tezhi|1235|-15.74,26.04
Wahiawā-Whitmore|780|21.51,-158.03
Senapparetti|64|10.96,78.11
Dambai|2537|8.07,0.18
Saikū|869|34.53,136.63
Tha Mai|1620|12.62,102.00
Burj al ‘Arab|57|30.90,29.55
Znamyanka|1095|48.72,32.66
South Ockendon|30|51.51,0.28
Hudson|346|41.24,-81.44
Shizunai-furukawachō|154|42.33,142.37
Kafr Takhārīm|1453|36.12,36.52
An Nāşirīyah|564|27.21,31.20
Massarosa|756|43.87,10.34
Yongle|1|31.01,109.50
Tejar|810|9.74,-84.23
Naraura|102|28.20,78.39
Pirajuí|14|-22.00,-49.46
Losser|1333|52.26,7.00
Conil de la Frontera|444|36.28,-6.09
Ōkuchi-shinohara|511|32.07,130.62
Gympie|105|-26.19,152.66
Dianópolis|864|-11.63,-46.82
Port Hueneme|79|34.15,-119.20
Bédiala|682|7.16,-6.31
Kenilworth|30|52.35,-1.58
Orobó|187|-7.75,-35.60
Vreden|317|52.04,6.83
Ngawi|95|-7.40,111.45
Ishikawa|852|26.42,127.82
Büdingen|469|50.29,9.11
Molde|2047|62.74,7.16
Quba|2538|41.36,48.51
Kailāshahar|712|24.33,92.00
Waldshut-Tiengen|497|47.62,8.22
Tizi-n-Tleta|1590|36.55,4.06
Eschborn|469|50.14,8.57
Holiday|322|28.19,-82.74
Triparappu|64|8.39,77.27
Bignay Uno|345|13.86,121.49
Sifra|2086|11.60,40.02
Shakhun’ya|257|57.68,46.61
Nuku‘alofa|2539|-21.14,-175.20
Kiboga|185|0.92,31.77
Pýrgos|1273|37.68,21.44
Vignola|721|44.48,11.01
Cenon|963|44.86,-0.53
Freire|1034|-38.95,-72.63
Deogarh|267|21.54,84.73
Chuka|2540|-0.33,37.65
Radcliff|490|37.84,-85.95
Boukoumbé|2028|10.18,1.11
Werder|1212|52.38,12.93
Parque das Nações|579|38.77,-9.10
Goiás|208|-15.93,-50.14
Sofo-Birnin-Gwari|164|11.02,6.78
Middelburg|305|-31.49,25.01
Rātu|238|23.42,85.21
Puthencruz|369|9.98,76.41
Hopewell|644|37.30,-77.29
Yongjia|1|29.57,106.00
Tsirang|2541|27.02,90.12
New Castle|198|41.00,-80.35
Seaham|30|54.84,-1.35
Kurandvād|13|16.68,74.59
Karcag|1839|47.32,20.93
Ar Ruţbah|1079|33.04,40.29
Yarumal|147|6.96,-75.42
Portalegre|2542|39.29,-7.43
Mazouna|1488|36.12,0.90
Palafrugell|182|41.92,3.16
South Elgin|113|41.99,-88.29
Nahrīn|1574|36.06,69.13
Leutkirch|497|47.83,10.02
Sergach|257|55.53,45.46
Apuí|135|-7.20,-59.89
Cumaru do Norte|215|-7.83,-50.77
Timurni|148|22.37,77.23
Thornaby-on-Tees|30|54.53,-1.30
Pachgaon|13|16.66,74.23
San José de Barlovento|757|10.30,-65.99
Prichard|1110|30.74,-88.08
New Brighton|697|45.07,-93.20
São Vicente Ferrer|343|-2.89,-44.88
San Lazzaro|721|44.47,11.41
Anniston|1110|33.66,-85.83
Pomezia|130|41.67,12.50
Lebu|1078|-37.61,-73.65
Ras el Ma|279|33.97,-5.10
Cedro|122|-6.61,-39.06
Palm Springs|322|26.64,-80.10
Tanjung Sepat|380|2.66,101.56
Ruston|760|32.52,-92.64
Rahata|13|19.72,74.48
Riachão das Neves|111|-11.75,-44.91
Quirinópolis|208|-18.45,-50.45
Gulu|1|31.33,109.44
Gīlān-e Gharb|493|34.14,45.92
Manjai Kunda|803|13.45,-16.70
Gualaco|1393|15.03,-86.07
Koundara|1356|12.48,-13.30
Eislingen|497|48.70,9.71
Wilmington|466|42.55,-71.17
Pāli|148|23.36,81.04
Combs-la-Ville|141|48.66,2.57
Barceloneta|2543|18.45,-66.54
Valadares|994|41.09,-8.63
Lisse|364|52.26,4.56
Bhawānīgarh|191|30.27,76.04
Suket|94|24.65,76.04
Motru|1817|44.80,22.97
Midlothian|131|32.48,-96.99
Ấp Hô Phòng|1067|9.23,105.42
Oxford|1332|34.37,-89.52
Candeias do Jamari|546|-8.81,-63.70
Nova Milanese|235|45.59,9.20
Bryukhovetskaya|357|45.80,39.00
Panniyannūr|369|11.75,75.58
Batu Kurau|410|4.97,100.80
Panghai|67|26.73,108.06
Baraki Barak|2544|33.97,68.95
Dax|963|43.71,-1.05
Coswig|530|51.13,13.58
Tabligbo|139|6.58,1.50
Krnov|917|50.09,17.70
Aghsu|2545|40.57,48.40
Piúma|574|-20.84,-40.72
Bundibugyo|1090|0.71,30.06
Ban Kamala|1766|7.96,98.28
Catete|43|-22.93,-43.18
Hartbeesfontein|746|-26.77,26.42
Quixeré|122|-5.07,-37.99
Neustrelitz|1170|53.36,13.07
Tiverton|30|50.90,-3.49
Ivohibe|2203|-22.48,46.88
Park Way|137|-15.91,-47.94
San Lorenzo|2546|13.42,-87.45
Sandyford|318|53.27,-6.23
Borssele|2144|51.42,3.73
Tafiré|381|9.07,-5.16
Bohu|75|41.98,86.63
Setti Fatma|323|31.23,-7.68
Balamban|333|10.50,123.72
Mutuípe|111|-13.23,-39.50
San Martín|837|3.70,-73.70
Monte Aprazível|14|-20.77,-49.71
Strakonice|1657|49.26,13.90
Senden|213|48.32,10.04
Kasamatsuchō|708|35.37,136.77
Khanpur Mahar|17|27.84,69.41
Lordelo do Ouro|994|41.15,-8.65
Kafr Mandā|1783|32.81,35.26
Cerro Azul|670|21.19,-97.74
Buan|479|35.73,126.73
Demba|255|-5.50,22.27
Büren|317|51.55,8.56
Hingorja|17|27.21,68.42
Koprivnica|2547|46.16,16.83
Oakdale|79|37.77,-120.85
Litvínov|1681|50.60,13.62
Wanshun|1|30.04,106.97
Darien|113|41.75,-87.97
Gulebage|75|38.41,77.23
Vukovar|2424|45.35,19.00
Bloomingdale|113|41.96,-88.08
Lolodorf|1613|3.23,10.73
Frontignan|582|43.45,3.76
Ādanāttutekkumuri Kizhakku|369|9.08,76.51
El Hermel|2087|34.39,36.38
Ankola|33|14.66,74.30
Mariāhu|102|25.60,82.60
Ayaviri|1013|-14.89,-70.59
Silvânia|208|-16.67,-48.61
Lubań|449|51.12,15.29
Carira|455|-10.36,-37.70
Tupiza|1387|-21.44,-65.72
Porto Sant'Elpidio|1688|43.25,13.76
Kilapavoor|64|8.91,77.43
Menzel Jemil|1404|37.24,9.91
İznik|91|40.43,29.72
Montecarlo|868|-26.57,-54.76
Ibiá|110|-19.48,-46.54
Chebba|2062|35.24,11.12
Snina|1738|48.99,22.15
Purwā|102|26.46,80.77
Uthai Thani|2548|15.38,100.02
Attimarappatti|64|8.74,78.11
Namyang|830|42.95,129.86
Płońsk|178|52.62,20.38
Dasnapur|42|19.65,78.51
Badāmibāgh|229|34.07,74.85
Venice|322|27.10,-82.45
Árgos|2031|37.63,22.73
Al Jumūm|63|21.62,39.70
Yatsuomachi-higashikumisaka|693|36.57,137.13
Sahāwar|102|27.80,78.83
Ludlow|466|42.16,-72.48
Bhuban|267|20.88,85.83
Ilave|1013|-16.08,-69.67
Duncan|459|48.78,-123.70
Guaranda|2549|-1.59,-79.00
Nilakottai|64|10.16,77.85
Manage|1160|50.50,4.24
Kihancha|1835|-1.19,34.62
Sidhaulī|102|27.28,80.83
Nava|421|28.42,-100.77
Ivatsevichi|792|52.71,25.34
Mayahi|762|13.96,7.67
Shabestar|230|38.18,45.70
Weligama|1660|5.98,80.43
Nyandoma|782|61.67,40.21
South Bradenton|322|27.46,-82.58
Santo Antônio|358|-6.31,-35.48
Yabu|209|35.40,134.77
Palavansathu|64|12.89,79.13
Quintero|811|-32.79,-71.53
Lý Sơn|922|15.37,109.12
Teodoro Sampaio|14|-22.53,-52.17
Urk|1243|52.66,5.60
Río Segundo|143|-31.65,-63.91
Feira Nova|187|-7.95,-35.39
Posto da Mata|111|-17.89,-39.86
Araçariguama|14|-23.44,-47.06
Novaya Usman’|306|51.64,39.41
Lodeynoye Pole|1689|60.73,33.56
Thị Trấn Tiên Yên|948|21.33,107.41
Qingnian|1|28.87,106.84
Adra|65|23.50,86.68
Nakagusuku|852|26.25,127.78
Hajnówka|884|52.74,23.58
Shōbu|243|36.07,139.60
Ino|817|33.55,133.43
Kigonsera|904|-10.80,35.05
Hillside|914|40.70,-74.23
Sarapāka|42|17.69,80.87
Foggy Bottom|440|38.90,-77.05
Bhānvad|45|21.93,69.78
North Plainfield|914|40.63,-74.43
Rotenburg|580|53.11,9.40
Someshwar|33|13.49,75.07
Ciempozuelos|89|40.16,-3.62
Wangyin|72|34.83,105.76
Acworth|584|34.07,-84.68
Zhongchao|67|26.14,109.22
Fo Tan|596|22.40,114.19
Shigang|1|31.14,109.36
Pascagoula|1332|30.37,-88.56
Lai Chi Van|2280|22.12,113.55
Hidrolândia|208|-16.96,-49.23
Sunny Isles Beach|322|25.95,-80.12
Maua|1761|0.23,37.94
Kingsville|103|42.10,-82.73
Svetlyy|617|54.68,20.13
Cantanhede|343|-3.63,-44.38
Mansourah|1312|36.09,4.45
De Meern|743|52.08,5.04
Losino-Petrovskiy|1027|55.87,38.19
Voiron|572|45.36,5.59
Roseburg|467|43.22,-123.34
Metzingen|497|48.54,9.28
Chapchal|75|43.84,81.15
Cunha|14|-23.07,-44.96
Loos|1029|50.61,3.02
Rojas|514|-34.20,-60.73
Narayanpur|315|19.72,81.24
Ấp Phước Tĩnh|8|10.40,107.18
Oxford|346|39.51,-84.75
Kushima|710|31.49,131.24
Mena|638|6.42,39.85
I-n-Tillit|1423|15.55,-0.46
Moskovskiy|1112|37.61,68.58
Namayumba|185|0.53,32.25
Staraya Kupavna|1027|55.81,38.18
Nāmagiripettai|64|11.46,78.27
Merrick|31|40.66,-73.55
Maldegem|563|51.21,3.45
Floridia|471|37.08,15.15
Nāwa|94|27.02,75.00
Timimoun|2550|29.26,0.24
Nogales|670|18.83,-97.16
Peravurani|64|10.29,79.20
Dhankutā|1018|26.98,87.33
Somerset|914|40.50,-74.49
Tinde|645|-3.88,33.20
Moses Lake|399|47.13,-119.28
Naukot|17|24.86,69.40
Fleurus|1160|50.48,4.55
Kathhāra|238|23.76,85.88
Acreúna|208|-17.40,-50.38
Yongxing|72|34.21,105.33
San Cataldo|471|37.48,13.99
São João da Madeira|1756|40.90,-8.49
Vilnohirsk|329|48.48,34.02
Saginaw|131|32.86,-97.36
Greater Northdale|322|28.11,-82.53
Northdale|322|28.09,-82.51
Moloto South|747|-25.46,28.65
Yokoshiba|327|35.65,140.48
Summit|914|40.72,-74.36
Watertown|1259|44.90,-97.12
Pikalëvo|1689|59.52,34.17
Charentsavan|2077|40.40,44.64
Kathlāl|45|22.90,72.99
Rulenge|1369|-2.72,30.63
Siwāna|94|25.65,72.42
Xiejiawan|72|34.81,105.17
Deoli|94|25.76,75.38
Kizhuparamba|369|11.25,76.02
Dutsen Wai|164|10.85,8.20
Toubakoura|1439|13.46,-7.38
Le Mée-sur-Seine|141|48.53,2.63
Ḥamīdiyeh|378|31.48,48.43
Dagbao I|729|5.56,-6.02
Palai|369|9.71,76.68
Alliance|346|40.92,-81.11
Mazagão|581|-0.12,-51.29
Chhanerā|148|21.96,76.69
Kalispell|1531|48.20,-114.31
Itaiópolis|456|-26.34,-49.91
Higashigō|1048|33.19,130.14
Orahovac|1654|42.40,20.65
Kalbatau|889|49.33,81.57
Ceres|208|-15.31,-49.60
San Giovanni la Punta|471|37.58,15.09
South Holland|113|41.60,-87.61
Tsurugi-asahimachi|626|36.45,136.63
Kurono|708|35.47,136.63
Tékane|2437|16.60,-15.35
Ryazhsk|557|53.71,40.08
Dongta|40|38.08,106.34
Warnes|167|-17.52,-63.17
Villeneuve-la-Garenne|141|48.94,2.31
Matinha|343|-3.10,-45.03
Marakkanam|64|12.19,79.94
Igra|472|57.55,53.05
Maguan|72|35.07,106.03
Kenmore|399|47.76,-122.24
Chhatrapur|267|19.36,84.98
Silva Jardim|43|-22.65,-42.39
Maswa|972|-2.68,33.98
Retford|30|53.32,-0.94
Wanlaweyn|1053|2.62,44.89
Del City|446|35.44,-97.44
Arrasate / Mondragón|790|43.06,-2.49
Tivoli|130|41.96,12.80
Cecina|756|43.31,10.52
Taveta|2043|-3.40,37.68
Bhinga|102|27.70,81.93
Derry|1566|42.88,-71.33
Haderslev|1224|55.25,9.49
Ottosdal|746|-26.81,26.01
Greystones|318|53.14,-6.06
Mersing|367|2.43,103.84
Bom Jesus dos Perdões|14|-23.14,-46.47
Tubmanburg|2551|6.87,-10.82
Fécamp|1210|49.76,0.37
Lauri|148|25.14,80.00
Hamtramck|475|42.39,-83.05
Hoxtolgay|75|46.52,86.00
Zhouzhuang|28|31.12,120.84
Carrizal|739|27.91,-15.41
Hartīshēk|608|9.16,43.35
Digih Habar Es|608|6.44,45.98
Atherton|30|53.52,-2.49
Jafaro|1860|-24.92,45.52
Volendam|418|52.49,5.07
Kuri Dulal|11|33.38,73.26
Chishmy|293|54.59,55.38
Duba|452|27.35,35.69
Marsiling|52|1.43,103.77
‘Ayn al Kurūm|631|35.35,36.26
Maliana|2552|-8.99,125.22
Kigumba|1090|1.81,32.01
Wekiwa Springs|322|28.70,-81.43
Kreuzlingen|2463|47.65,9.18
Berkhamsted|30|51.76,-0.57
Guiset East|1261|16.07,120.68
Leesburg|322|28.81,-81.88
Ecoporanga|574|-18.37,-40.83
Ribarroja del Turia|382|39.55,-0.57
Mogliano Veneto|978|45.56,12.24
Loma de Gato|607|14.79,121.00
Duarte|79|34.14,-117.98
Noicattaro|854|41.03,16.99
Ad Dānā|1453|36.21,36.77
Converse|131|29.52,-98.32
Koekelberg|319|50.86,4.33
Łaziska Górne|901|50.15,18.84
Meinerzhagen|317|51.11,7.65
Maḩmūdābād Nemūneh|812|36.29,49.90
Santiago de Cao|304|-7.96,-79.24
Pitrufquén|1034|-38.99,-72.64
Torre del Mar|444|36.74,-4.09
Sant Feliu de Guíxols|182|41.78,3.03
Cormeilles-en-Parisis|141|48.97,2.20
Nalambūr|64|13.09,80.17
Pinhalzinho|456|-26.85,-52.99
Khosrowshahr|230|37.95,46.05
Halden|1731|59.12,11.39
Villa Park|113|41.89,-87.99
Zedelgem|563|51.14,3.14
Adjaouèrè|2099|7.00,2.61
Iracemápolis|14|-22.58,-47.52
Zhouqu Chengguanzhen|72|33.78,104.36
Elsdorf|317|50.94,6.57
Pakxan|2553|18.39,103.66
Mrągowo|1267|53.86,21.31
Menderes|100|38.25,27.13
Monreale|471|38.08,13.29
Kuppam|177|12.75,78.34
Nang Rong|2420|14.64,102.79
Ortigueira|156|-24.21,-50.95
Makurazaki|511|31.27,130.32
Vertentes|187|-7.90,-35.99
Arroio do Meio|217|-29.40,-51.95
Koksijde|563|51.12,2.64
Fatehābād|102|27.03,78.30
Decatur|584|33.77,-84.30
Kīl Bhuvanagiri|64|11.44,79.65
Caaporã|383|-7.52,-34.91
Saktī|315|22.03,82.96
Andrychów|385|49.85,19.34
Park Forest|113|41.49,-87.67
Serro|110|-18.60,-43.38
Karuvanthuruthy|369|11.17,75.82
Fidenza|721|44.87,10.06
Roshal’|1027|55.67,39.87
Adré|1397|13.47,22.20
Heredia|2554|10.00,-84.12
Zalun|1035|17.48,95.56
Soltau|580|52.99,9.84
Kollivāyal|64|11.50,76.48
Naka-niida|298|38.57,140.85
Christiansburg|644|37.13,-80.41
Sysert’|216|56.50,60.82
Pushun|1|30.47,107.60
Sant Joan d'Alacant|382|38.40,-0.44
Jurupa Valley|79|33.99,-117.52
Hellevoetsluis|364|51.83,4.13
Ashland|79|37.69,-122.11
Artémida|457|37.97,24.00
Phanat Nikhom|1098|13.45,101.18
West and East Lealman|322|27.82,-82.69
Sancoale|1607|15.38,73.90
Batu Anam|367|2.58,102.71
Farragut|441|35.88,-84.15
Toyohama|129|34.71,136.93
Ōizumimachi|23|35.76,139.60
La Porte|360|41.61,-86.71
Marsberg|317|51.46,8.85
Dubnica nad Váhom|1977|48.96,18.17
Los Reyes Acozac|189|19.77,-98.98
Seesen|580|51.89,10.18
Sokolov|2152|50.18,12.64
Paosha|72|33.72,105.68
Polichalur|64|12.99,80.14
Labis|367|2.38,103.02
Westerstede|580|53.26,7.93
Malanday|345|14.71,121.13
São Miguel do Araguaia|208|-13.28,-50.16
Moncada|382|39.55,-0.40
Ban Na San|1429|8.80,99.36
Kampung Batu Empat|367|1.78,103.87
Kaiama|302|9.61,3.94
Mount Vernon Triangle|440|38.90,-77.02
Árta|1898|39.16,20.99
Taphan Hin|2295|16.22,100.42
Béguédo|1640|11.78,-0.73
Bhābhar|45|24.07,71.60
São Francisco de Paula|217|-29.45,-50.58
Hohen Neuendorf|1212|52.68,13.28
Sainte-Foy-lès-Lyon|572|45.73,4.80
Playas del Rosario|775|17.85,-92.93
Rembertów|178|52.26,21.16
Muzambinho|110|-21.38,-46.53
Khanu Woralaksaburi|1971|16.06,99.86
Rydułtowy|901|50.06,18.42
Pio XII|343|-3.83,-45.15
Toguchin|192|55.24,84.40
Nowrozabad|148|23.35,80.98
Khānsār|204|33.22,50.31
Yŏnggwang-ŭp|536|40.02,127.45
Gelnhausen|469|50.20,9.19
Castel Volturno|349|41.03,13.94
Laungowāl|191|30.19,75.68
Mondovì|372|44.40,7.82
Gnatroa|927|5.92,-6.15
Lavradio|1520|38.67,-9.05
Prairie Village|719|38.99,-94.63
Kam Tin|907|22.44,114.06
Smithfield|1195|41.92,-71.55
Mbaïki|2555|3.87,17.99
Wāliṅ|506|27.98,83.76
Coín|444|36.66,-4.76
Namie|769|37.48,141.00
Clarksville|360|38.30,-85.76
Huetamo de Núñez|416|18.63,-100.90
Siyeke|75|36.89,81.52
Bangolo|1025|7.01,-7.49
Ossett|30|53.68,-1.58
Chāchaura|148|24.18,77.00
Ghulewadi|13|19.60,74.19
Wadsworth|346|41.03,-81.73
Esparreguera|182|41.54,1.87
Chandrakona|65|22.73,87.52
Chatuchak subdistrict|58|13.83,100.56
Sant Antoni de Portmany|658|38.98,1.30
Santa Maria das Barreiras|215|-8.87,-49.71
Dasheng|1|29.89,106.90
Dayang|72|34.99,106.07
Sangod|94|24.93,76.29
Camas|399|45.59,-122.40
Tsz Ching Estate|675|22.35,114.20
Kafr Zaytā|631|35.37,36.60
Elburg|1238|52.45,5.84
Kherālu|45|23.89,72.62
El Ksiba|1114|32.57,-6.02
Edegem|563|51.16,4.45
Swanley|30|51.40,0.17
Farakka|65|24.82,87.90
Mulavukad|369|10.01,76.26
Luchegorsk|502|46.44,134.29
Fubang|48|22.90,99.80
Göd|1836|47.68,19.13
Sakaraha|1233|-22.90,44.53
Gohouo|1025|7.05,-7.44
Mangalvedha|13|17.51,75.45
Quellón|1012|-43.12,-73.62
Nova Alvorada do Sul|351|-21.47,-54.38
Tongjiaxi|1|29.68,106.44
Reigate|30|51.24,-0.21
Māniyūr|369|11.55,75.65
Kantābānji|267|20.47,82.92
Kafr Lāhā|402|34.89,36.50
Fort Walton Beach|322|30.42,-86.62
Linëvo|192|54.46,83.38
Alfter|317|50.73,7.02
Māmūnīyeh|590|35.30,50.50
Orbassano|372|45.01,7.54
Nerja|444|36.75,-3.87
Oliveira dos Brejinhos|111|-12.32,-42.90
Fengjia|1|29.39,108.78
Ucuma|509|-12.96,15.06
San Justo|337|-30.79,-60.59
Mossaka|2296|-1.22,16.80
Kizel|326|59.05,57.65
Geneva|113|41.89,-88.31
Brent|322|30.47,-87.24
Sondershausen|1099|51.37,10.87
Las Matas de Farfán|1825|18.87,-71.52
Intich’o|637|14.28,39.15
Āyana|638|9.88,36.62
Adebaye|637|14.20,36.76
Damboya|1199|7.35,37.95
Verdun|930|49.16,5.38
Goaso|2283|6.80,-2.52
Palmas de Monte Alto|111|-14.27,-43.16
Santa María de Jesús|2146|14.49,-90.71
Chalthan|45|21.15,72.96
San Miguel del Monte|514|-35.44,-58.81
South Euclid|346|41.52,-81.52
Collingwood|103|44.48,-80.22
Niakaramandougou|381|8.66,-5.29
Dashu|1|31.21,109.32
Ogura|749|36.46,139.00
Gorongosa|442|-18.68,34.07
Kırkağaç|1023|39.11,27.67
Tāzah Khūrmātū|313|35.30,44.33
Santa María Atzompa|988|17.10,-96.78
Kutná Hora|1854|49.95,15.27
Aghajari|378|30.70,49.83
Jainagar|183|26.59,86.14
Ubiaja|172|6.66,6.38
Torrelodones|89|40.58,-3.93
Gajowice|449|51.10,17.00
Çaycuma|1610|41.43,32.08
Kopawor|229|34.53,74.26
Zemoura|1488|35.72,0.76
Conceição de Macabu|43|-22.09,-41.87
Vredendal|61|-31.67,18.50
Huamachuco|304|-7.80,-78.07
Camabatela|1294|-8.19,15.37
Lake Sebu|291|6.22,124.71
Tenango de Arista|189|19.10,-99.59
Sakri|13|20.99,74.31
Brushy Creek|131|30.51,-97.74
Dattāpur|13|20.78,78.14
Laguna de Duero|876|41.58,-4.72
Bakal|272|54.94,58.81
Świebodzin|1519|52.25,15.53
Środa Wielkopolska|559|52.23,17.28
Rottingdean|30|50.81,-0.06
Umarsera|13|20.37,78.12
Napāsar|94|27.96,73.56
Dagana|992|16.48,-15.60
Shendurjana|13|21.52,78.28
Pātūr|13|20.46,76.94
Westchase|322|28.06,-82.61
Sugar Hill|584|34.11,-84.03
Kebonarun|179|-7.70,110.56
Beroun|1854|49.96,14.07
Ōyama|396|34.60,138.22
Shibetsu|154|43.66,145.13
Kamienna Góra|449|50.78,16.03
Cazin|437|44.97,15.94
Vélizy-Villacoublay|141|48.78,2.19
Baléyara|2218|13.78,2.95
Musan-ŭp|830|42.23,129.21
Chiconcuac|189|19.56,-98.90
Digboi|334|27.39,95.62
Hulbuk|1112|37.81,69.65
Farkhor|1112|37.49,69.40
Carcaixent|382|39.12,-0.45
Bostānābād|230|37.85,46.84
Amersham|30|51.67,-0.62
Mooi River|87|-29.21,29.99
Phumĭ Tnaôt|2556|12.95,104.57
Chillicothe|346|39.33,-82.98
Zabré|1640|11.18,-0.63
Herval dOeste|456|-27.19,-51.49
Jirapur|148|24.02,76.38
Paraguaçu|110|-21.55,-45.74
Aoulef|1869|26.97,1.08
Kalleribhāgam|369|9.05,76.56
Saint-Lô|1210|49.12,-1.09
Balbriggan|318|53.61,-6.18
Muthupet|64|10.40,79.49
Ban Nong Wua So|1437|17.27,103.22
Łęczna|809|51.30,22.88
Guapiaçu|14|-20.80,-49.22
Bhaun|11|32.86,72.76
Yaloké|786|5.32,17.10
Tauramena|1271|5.02,-72.75
Tuxpan|813|21.94,-105.30
Pampierstad|1380|-27.78,24.69
Dum Duma|334|27.57,95.56
South Lake Tahoe|79|38.93,-119.98
Tīrān|204|32.70,51.15
Letňany|282|50.13,14.52
Sombrerete|1264|23.63,-103.64
Feraoun|1244|36.56,4.85
Mīlē|2086|11.42,40.76
Tepecik|6|41.03,28.55
West Carson|79|33.82,-118.29
Paramirim|111|-13.44,-42.24
Poggibonsi|756|43.47,11.15
Mogán|739|27.88,-15.73
Căuşeni|2557|46.64,29.41
Crowborough|30|51.06,0.16
Otukpa|730|7.10,7.66
Khadyzhensk|357|44.43,39.54
Massapequa|31|40.68,-73.47
Al Jazeera Aba|797|13.32,32.61
Ferūnābād|41|35.52,51.62
Aquidabã|455|-10.28,-37.02
Pāmpur|229|34.02,74.92
Bougado|994|41.34,-8.55
El Mansouria|82|33.75,-7.30
Canton|466|42.16,-71.14
Karak City|2530|31.16,35.76
Gembloux|1160|50.56,4.70
Munderi|369|11.93,75.45
Maamba|1235|-17.37,27.15
Ḩājjīābād|260|28.36,54.42
Roselle|914|40.65,-74.26
Lincoln|1195|41.92,-71.44
Lumberton|347|34.62,-79.01
Sūrajgarh|94|28.31,75.73
Kağızman|1638|40.16,43.13
Jinlong|1|29.51,106.06
Lindlar|317|51.02,7.38
Kadayal|64|8.41,77.27
Carbonia|1352|39.16,8.52
Mwanhuzi|972|-3.53,34.32
Mungo|509|-11.83,16.24
San Pablo|2554|10.00,-84.10
Achères|141|48.96,2.07
Porac|607|15.07,120.54
Petatlán|462|17.54,-101.27
Tsukumiura|614|33.08,131.87
Uruçuí|363|-7.23,-44.56
Lusaka West|136|-15.32,28.11
Porto Torres|1352|40.83,8.41
Legnago|978|45.19,11.30
Yasothon|2558|15.79,104.15
Karben|469|50.23,8.77
Hadley Wood|30|51.67,-0.17
Oguta|551|5.71,6.81
Núcleo Bandeirante|137|-15.87,-47.97
São Miguel do Guaporé|546|-11.69,-62.71
Yamaranguila|2559|14.28,-88.24
Kundli|232|28.87,77.12
Bālāchor|191|31.06,76.30
Bad Pyrmont|580|51.99,9.25
Miandrivazo|1998|-19.53,45.46
Pushkar|94|26.49,74.55
Wieluń|478|51.22,18.57
Beni Khiar|1585|36.47,10.78
Tsetserleg|2560|47.48,101.45
Honglu|1|29.35,105.73
Timbiquí|847|2.77,-77.67
Toviklin|2209|6.89,1.84
Taylors|1379|34.92,-82.30
Rixensart|1160|50.71,4.53
Luckenwalde|1212|52.09,13.17
Bela Vista|351|-22.11,-56.53
As Sibā‘īyah|701|25.19,32.68
Guben|1212|51.95,14.71
Anagé|111|-14.61,-41.14
Doda|229|33.15,75.55
Diễn Thành|398|18.98,105.60
Donaueschingen|497|47.96,8.50
Karanpur|94|29.84,73.46
Ashburton|688|-43.90,171.73
Yucca Valley|79|34.11,-116.43
G‘azalkent|1194|41.56,69.77
Macarani|111|-15.57,-40.42
Gorbitz|530|51.05,13.66
Chapala|219|20.29,-103.19
Shahrak-e ‘Alā’īn|41|35.58,51.46
Trat|2245|12.24,102.52
Kilkenny|318|52.65,-7.25
Boraure|1133|10.25,-68.77
Xanten|317|51.66,6.45
Westford|466|42.58,-71.44
Maracaçumé|343|-2.04,-45.96
Zacatepec de Hidalgo|805|18.65,-99.19
Chemini|1244|36.60,4.62
Navalcarnero|89|40.29,-4.01
Ibirubá|217|-28.63,-53.09
Lunéville|930|48.59,6.49
Samthar|102|25.84,78.91
Clarines|386|9.94,-65.17
Meiningen|1099|50.57,10.42
Banat|102|29.46,77.35
Fronan|381|8.21,-5.13
Dhekiajuli|334|26.70,92.48
Biéby|1405|6.08,-3.64
Xinshi|1|29.96,107.10
Guayama|2561|17.98,-66.11
Loja|444|37.17,-4.15
Damboa|295|11.16,12.76
Māndalgarh|94|25.19,75.07
Edgewater|322|28.99,-80.90
Polkowice|449|51.50,16.07
Eckernförde|995|54.47,9.84
Deuil-la-Barre|141|48.98,2.33
Cuenca|345|13.90,121.05
Planadas|562|3.20,-75.65
Coronel Pringles|514|-37.99,-61.35
Mount Barker|221|-35.07,138.87
Opfikon|694|47.43,8.58
Yashiro|209|34.92,134.97
Mhango|645|-3.28,32.85
Allison Park|198|40.56,-79.96
Shawan|72|33.63,104.56
Nāḩiyat al Fuhūd|538|30.97,46.72
Barāra|232|30.21,77.04
Kodamachō-kodamaminami|243|36.18,139.13
El Jem|2062|35.30,10.72
Aglantziá|1158|35.15,33.40
Medina del Campo|876|41.31,-4.91
La Celle-Saint-Cloud|141|48.85,2.15
Suai|2562|-9.31,125.26
Baie-Comeau|173|49.22,-68.15
Santa Rita|1486|15.20,-87.88
Bloomfield|1357|41.83,-72.73
Bandar Baru Salak Tinggi|380|2.81,101.74
Bay Point|79|38.03,-121.96
Sahline|1658|35.75,10.71
Portsmouth|1566|43.08,-70.76
Dillingen|1217|49.36,6.73
Wexford|318|52.33,-6.46
Ladário|351|-19.00,-57.60
Pedro Canário|574|-18.03,-40.15
Annecy-le-Vieux|572|45.92,6.14
Selydove|354|48.15,37.30
Kilwa Masoko|1651|-8.93,39.51
Boca da Mata|311|-9.64,-36.22
Takaba|1543|3.36,40.22
Sedalia|616|38.70,-93.23
Namrole|791|-3.85,126.73
Mari|383|-7.06,-35.32
Naples|322|26.14,-81.80
Sceaux|141|48.78,2.29
Jiangnan|1|29.79,107.04
Nyamata|1619|-2.20,30.14
Überlingen|497|47.77,9.17
Hlanganani|747|-24.96,31.17
Wilnsdorf|317|50.82,8.10
Bastos|14|-21.92,-50.73
Aarau|2563|47.39,8.04
Tammampatti|64|11.44,78.49
Chamba|1250|32.56,76.13
Bozova|649|37.36,38.53
Tanki Leendert|2397|12.54,-70.02
Punākha|2564|27.59,89.88
Huskvarna|1551|57.79,14.30
Havza|723|40.97,35.66
Juma Shahri|510|39.72,66.66
Parelhas|358|-6.69,-36.66
Renxian|1|30.66,107.68
Patterson|79|37.47,-121.13
Boquira|111|-12.82,-42.73
Greenfield|360|39.79,-85.77
Alta Floresta d'Oeste|546|-11.97,-61.95
Livadeiá|1965|38.44,22.88
Waynesboro|644|38.07,-78.89
Riacho das Almas|187|-8.13,-35.86
Kowŏn-ŭp|536|39.44,127.24
Oostkamp|563|51.15,3.23
Jebba|302|9.12,4.82
Mahādula|13|21.25,79.08
Kampung Teluk Kumbar|1065|5.29,100.25
Ad Darbāsīyah|678|37.07,40.65
Hoogezand|1017|53.16,6.76
H Street NE|440|38.90,-77.00
Ruhango|1703|-2.22,29.79
Chaksawari|426|33.26,73.79
Bedford|622|44.73,-63.67
Lannion|1061|48.73,-3.46
Waren|1170|53.52,12.68
Cerqueira César|14|-23.04,-49.17
Richmond|30|51.46,-0.31
Shimanovsk|1071|52.00,127.68
Fort St. John|459|56.25,-120.85
Kotli Loharan|11|32.59,74.49
Katesh|1876|-4.52,35.38
Albertville|1110|34.27,-86.21
General Juan Madariaga|514|-37.00,-57.14
Loncoche|1034|-39.37,-72.63
Cardito|349|40.95,14.30
Bānsdīh|102|25.88,84.22
Rolante|217|-29.65,-50.58
Srisailam Project RFC Township|177|16.07,78.87
Masatepe|1441|11.91,-86.14
Belén de Umbría|625|5.20,-75.87
Cikcilli|240|36.55,32.03
Shahpur Chakar|17|26.15,68.65
Aguilares|566|13.96,-89.19
Cordeiro|43|-22.03,-42.36
Bogandé|1820|12.98,-0.15
Nhamundá|135|-2.19,-56.71
Glauchau|530|50.82,12.54
Pukekohe East|203|-37.20,174.95
Stoneham|466|42.48,-71.10
Tambaú|14|-21.70,-47.27
Bacheli|315|18.68,81.27
Ahfir|556|34.95,-2.10
Rimavská Sobota|1807|48.38,20.02
Icapuí|122|-4.71,-37.36
Madre de Deus|111|-12.74,-38.62
Moularès|1649|34.49,8.27
Āsika|267|19.61,84.66
Berestyn|231|49.38,35.44
Shangchong|67|26.25,108.66
Stadtallendorf|469|50.82,9.01
Basking Ridge|914|40.71,-74.55
Perrysburg|346|41.56,-83.63
Azambuja|579|39.07,-8.87
São João do Piauí|363|-8.36,-42.25
Erie|425|40.05,-105.05
Pilar de la Horadada|382|37.87,-0.79
Baoluan|1|29.76,107.68
Guruvāyūr|369|10.59,76.04
Matupá|495|-10.17,-54.93
Denain|1029|50.33,3.39
Marang|673|5.21,103.21
Atoyac de Álvarez|462|17.21,-100.43
Liuping|72|34.89,105.72
Allauch|362|43.34,5.48
Speke|30|53.34,-2.84
Garston|30|53.33,-2.90
Michle|282|50.05,14.46
Shimoda|396|34.68,138.94
Bayi|365|29.66,94.36
Indabaguna|637|13.95,38.18
Kovylkino|842|54.04,43.92
Klamath Falls|467|42.22,-121.78
Clinton|1107|41.14,-112.05
Akaike|194|33.69,130.77
Concarneau|1061|47.88,-3.92
Otradnoye|1689|59.78,30.82
Zabrat|128|40.48,49.94
Eysines|963|44.88,-0.65
Lālru|191|30.49,76.80
Halle|317|52.06,8.36
Bansalan|165|6.79,125.21
Green Valley|188|31.85,-110.99
Inopacan|977|10.50,124.74
Kitzingen|213|49.74,10.15
La Jagua de Ibirico|601|9.56,-73.33
Aţ Ţaraf|259|25.36,49.73
Eldama Ravine|2488|0.05,35.73
Orós|122|-6.24,-38.91
Perdões|110|-21.09,-45.09
Paxtakor Shahri|1230|40.31,67.96
Siilinjärvi|1477|63.08,27.67
Evans|425|40.38,-104.69
Mandan|1518|46.83,-100.89
Armilla|444|37.14,-3.63
Rawicz|559|51.61,16.86
Ibicaraí|111|-14.87,-39.59
Demirci|1023|39.05,28.66
Winchester|466|42.45,-71.14
Habhab|1246|33.78,44.51
Igreja Nova|311|-10.13,-36.66
Fortín de las Flores|670|18.91,-97.00
Bilohorodka|1130|50.39,30.23
Okemos|475|42.72,-84.43
Judian|48|27.31,99.65
Penja|239|4.64,9.68
Chotila|45|22.42,71.20
Croix|1029|50.68,3.15
Vāsudevanallūr|64|9.24,77.41
Auerbach|530|50.51,12.40
Forbach|930|49.19,6.89
Schortens|580|53.54,7.95
Arnold|616|38.43,-90.38
Kuju|238|23.73,85.51
Wittmund|580|53.58,7.78
Cabra|444|37.47,-4.44
Péfki|457|38.06,23.79
Hafshejān|1450|32.23,50.79
Galūgāh|985|36.73,53.81
Manosque|362|43.83,5.79
East Moline|113|41.50,-90.44
Hebburn|30|54.97,-1.52
Darton|30|53.59,-1.53
Brummen|1238|52.09,6.16
Padmanābhapuram|64|8.24,77.33
Kiwira|554|-9.17,33.54
Owen Sound|103|44.57,-80.94
Mandāwar|102|29.49,78.13
Zhangaqorghan|774|43.91,67.25
West Pensacola|322|30.43,-87.28
Paippad|369|9.42,76.58
Kinston|347|35.26,-77.58
Lichtenfels|213|50.15,11.06
Mahgawān|148|26.49,78.62
Kondasamudram|64|12.95,78.88
Dagadji|729|5.13,-6.81
Bad Kissingen|213|50.20,10.08
Terrier Rouge|2565|19.64,-71.95
Valongo|994|41.19,-8.50
Bedi|45|22.50,70.04
Çine|1289|37.61,28.06
Guocun|1|30.57,108.17
Isla Cristina|444|37.20,-7.32
Tiom|1893|-3.92,138.45
Tekāri|183|24.94,84.84
Dindori|148|22.94,81.08
Sugita|81|35.38,139.62
Shelbyville|441|35.48,-86.46
Veresegyház|1836|47.65,19.30
Cártama|444|36.71,-4.63
Channagiri|33|14.02,75.93
Armidale|51|-30.50,151.67
Nakhon Nayok|2566|14.20,101.21
Kuzhithurai|64|8.32,77.19
Ban Laongam|2567|15.47,106.17
Balwyn North|53|-37.79,145.09
Assab|2568|13.01,42.74
Sīrē|638|8.32,39.48
Dibate|1855|10.65,36.22
Kiziba|185|0.51,32.35
Bequimão|343|-2.45,-44.78
Várpalota|1993|47.20,18.14
Seligenstadt|469|50.04,8.97
Assomada|2569|15.10,-23.68
Marquette|475|46.54,-87.40
Kodamthuruth|369|9.80,76.30
Telsiai|2361|55.98,22.25
Hongzhou|67|26.13,109.41
Ghātanji|13|20.14,78.31
El Bolsón|1647|-41.96,-71.53
Ōmamachō-ōmama|749|36.43,139.28
Sonthofen|213|47.52,10.28
Fairfield Heights|360|39.83,-86.38
Bensekrane|1249|35.07,-1.22
Biddeford|1883|43.49,-70.45
Vecsés|1836|47.41,19.29
Buritirama|111|-10.71,-43.63
Workington|30|54.64,-3.54
Haidong Zhen|48|25.71,100.26
Maro|2030|9.22,17.71
Qiaotou|72|33.11,104.81
Naduvattam|369|10.88,76.00
Lugo|721|44.42,11.91
Gryfino|720|53.25,14.49
Golden Valley|697|45.01,-93.35
Bananeiras|383|-6.75,-35.63
Illescas|1252|40.12,-3.85
Náchod|1676|50.42,16.16
Canyon Lake|131|29.88,-98.26
Saint-Mandé|141|48.84,2.42
Conda|1134|-11.11,14.34
Capunda|1134|-11.13,14.47
Chhāta|102|27.72,77.51
Conda|1039|42.73,-111.53
‘Ar‘ara BaNegev|1057|31.16,35.02
Ghayl Bā Wazīr|512|14.78,49.37
Chã Grande|187|-8.24,-35.46
Taperoá|111|-13.54,-39.10
Verena|26|-25.48,29.03
Siqueira Campos|156|-23.69,-49.83
Patzicía|1636|14.63,-90.93
Oxford|1110|33.61,-85.83
Arzignano|978|45.52,11.33
Galébré|927|6.01,-6.29
Kopřivnice|917|49.60,18.14
Groß-Umstadt|469|49.87,8.93
Traunreut|213|47.96,12.59
Santo Antônio do Içá|135|-3.10,-67.94
Muara Bungo|483|-1.49,102.11
Birkerød|285|55.85,12.43
Amposta|182|40.71,0.58
Lenger|1063|42.18,69.89
Jose Pañganiban|1203|14.29,122.69
Krzyki-Partynice|449|51.06,17.00
South Milwaukee|534|42.91,-87.86
Horley|30|51.17,-0.16
Ebara|23|35.61,139.70
San Ignacio|2570|17.16,-89.07
Marina|79|36.68,-121.80
Vilar|1756|40.63,-8.63
Cowes|30|50.76,-1.30
Mukilteo|399|47.94,-122.30
Dupax del Sur|1274|16.28,121.09
Barnes|30|51.47,-0.25
Bobonong|2008|-21.97,28.44
Santa Cruz de Mora|879|8.40,-71.64
Cassano Magnago|235|45.67,8.83
Rancho San Diego|79|32.75,-116.94
Iriona|1557|15.97,-85.09
Löbtau|530|51.04,13.69
Sampués|924|9.18,-75.38
Pirkkala|974|61.46,23.63
Taurage|2571|55.25,22.29
Merefa|231|49.82,36.06
Sanaur|191|30.30,76.46
Békés|1959|46.77,21.13
Sheksna|855|59.21,38.51
Charleston|113|39.50,-88.18
Abdulino|531|53.69,53.66
Yarovoye|485|52.93,78.58
São José da Laje|311|-9.01,-36.06
Vrede|539|-27.43,29.17
Eschwege|469|51.18,10.05
Dippa Kunda|803|13.44,-16.69
Bidbid|1759|23.41,58.13
Bedford|1566|42.95,-71.52
Moussadougou|927|6.15,-5.69
Qitang|1|29.78,106.29
Kuang|380|3.26,101.55
Shāzand|590|33.93,49.41
Terek|1028|43.48,44.14
Eppingen|497|49.14,8.91
Caia|442|-17.82,35.34
Chhor|17|25.51,69.78
Västervik|2251|57.76,16.64
Itapoá|456|-26.12,-48.62
Reethapuram|64|8.18,77.25
Teofilândia|111|-11.48,-39.00
Uxbridge|103|44.10,-79.12
Romita|197|20.87,-101.52
Pleasant Plains|440|38.93,-77.02
Jimaguayú|789|21.24,-77.83
Kottappally|369|11.61,75.66
Caparica|1520|38.66,-9.20
Tinja|1404|37.16,9.76
Hacılar|224|38.64,35.45
Volnovakha|354|47.60,37.49
Crisópolis|111|-11.51,-38.15
Follonica|756|42.93,10.76
Troyan|2429|42.89,24.72
Qingping|1|29.98,106.52
Areeiro|579|38.74,-9.14
Oýrat|1156|41.95,59.91
Cauto Cristo|1189|20.56,-76.47
Palma del Río|444|37.70,-5.28
Serchhīp|888|23.29,92.85
Montmorency|141|48.99,2.34
Tanushimarumachi-toyoki|194|33.35,130.68
Carrboro|347|35.91,-79.08
Dukinfield|30|53.47,-2.09
Crest Hill|113|41.55,-88.10
Pudupattanam|64|12.51,80.15
Saint Andrews|1379|34.04,-81.10
Hino|796|35.00,136.25
Oegstgeest|364|52.18,4.47
San José de Ocoa|2572|18.55,-70.51
San Nicola la Strada|349|41.05,14.33
Dalat|707|2.67,112.08
Oued el Alleug|818|36.56,2.79
Telhāra|13|21.03,76.84
Arouca|1756|40.93,-8.24
Thiene|978|45.71,11.48
Garko|535|10.18,11.16
Gardanne|362|43.45,5.47
Altinho|187|-8.49,-36.06
Lephalale|940|-23.67,27.74
Olho d'Água das Flores|311|-9.54,-37.29
Furano|154|43.35,142.38
Oghi|62|34.50,73.01
Mokwa|676|9.29,5.05
Paiján|304|-7.73,-79.30
Narkher|13|21.47,78.53
Działdowo|1267|53.24,20.17
Zerbst|1021|51.97,12.09
Les Lilas|141|48.88,2.42
Dronfield|30|53.30,-1.48
Sasmuan|607|14.94,120.62
Jandaia do Sul|156|-23.60,-51.64
Lebedinovka|1837|42.88,74.68
Zelenchukskaya|1491|43.85,41.59
Hoeyang|826|38.71,127.60
Ashland|490|38.48,-82.64
Ajnāla|191|31.84,74.76
Al-Fashaqah|758|14.40,35.87
Kuyera|638|7.30,38.65
Puente de Ixtla|805|18.61,-99.32
Ripley|30|53.03,-1.40
Zemst|563|50.98,4.46
Alto Alegre|686|2.90,-61.50
Francavilla al Mare|1511|42.42,14.28
Isaka|645|-3.90,32.93
São Domingos do Araguaia|215|-5.54,-48.73
Hays|719|38.88,-99.33
Hlohlolwane|539|-28.92,27.57
Molave|320|8.08,123.49
ʻEwa Beach-Iroquois Point|780|21.32,-157.99
Santa Bárbara do Pará|215|-1.22,-48.29
Anthiyur|64|11.58,77.59
Sulmona|1511|42.05,13.93
Fleury-les-Aubrais|1383|47.93,1.92
Bisālgarh|712|23.68,91.28
São Marcos|217|-28.97,-51.07
Dhulagari|65|22.58,88.17
Kuseifa|1057|31.25,35.09
San Pedro Totoltepec|189|19.31,-99.57
Ḩalḩūl|1300|31.58,35.10
Mililani Mauka|780|21.48,-157.99
Cassino|130|41.49,13.83
Xoxocotla|805|18.69,-99.25
Dammarie-les-Lys|141|48.52,2.65
Kafr Qari‘|908|32.51,35.05
Porto Real|43|-22.42,-44.29
Klotzsche|530|51.11,13.77
Samtredia|1414|42.15,42.34
Goodlands|2573|-20.04,57.65
Kremenets|1069|50.10,25.73
Las Torres de Cotillas|621|38.03,-1.24
Ha Tsuen|907|22.45,113.99
Talala|45|21.05,70.53
Suvorov|609|54.12,36.50
Ferguson|616|38.74,-90.31
Hansestadt Salzwedel|1021|52.85,11.15
Phayao|2505|19.19,99.88
Grivegnée|1160|50.62,5.61
Jauja|639|-11.78,-75.50
Caxambu|110|-21.98,-44.93
Omagh|788|54.60,-7.30
Bayaguana|2574|18.75,-69.64
Būndu|238|23.16,85.59
Conway|1379|33.84,-79.05
Muxaluando|468|-8.12,14.29
Püttlingen|1217|49.29,6.89
March|30|52.55,0.09
Lino Lakes|697|45.16,-93.09
Zhuantang|1|28.90,106.67
West Lake Stevens|399|47.99,-122.10
Itapecerica|110|-20.47,-45.13
Paka|673|4.64,103.44
Itambacuri|110|-18.03,-41.69
Aichach|213|48.46,11.13
Novy Oskol|794|50.76,37.86
Gazojak|1052|41.19,61.40
Teliamura|712|23.84,91.63
New Hope|697|45.04,-93.39
Mirador|343|-6.37,-44.36
Devgadh Bāriya|45|22.71,73.91
Shin’ichi|274|34.56,133.27
Gikongoro|1703|-2.46,29.57
Caohui|1|30.40,107.47
Stowmarket|30|52.19,1.00
Hendrik-Ido-Ambacht|364|51.84,4.64
Patharia|148|23.90,79.19
Yachiyo|946|36.18,139.89
Patnāgarh|267|20.71,83.13
Kiraoli|102|27.14,77.79
Palm River-Clair Mel|322|27.92,-82.38
Glencoe|87|-28.18,30.15
Trussville|1110|33.62,-86.61
Tabursuq|1943|36.46,9.25
Klaukkala|460|60.38,24.75
Belas|579|38.78,-9.26
Az Zuwaytīnah|1431|30.95,20.12
Jēkabpils|2575|56.50,25.86
Alagoa Nova|383|-7.07,-35.76
Bhānpura|148|24.51,75.75
Perinjanam|369|10.31,76.15
l'Alfàs del Pi|382|38.58,-0.10
Shuren|1|29.99,107.74
Esquías|1459|14.74,-87.37
Xinyingpan|48|27.17,100.92
Vaterstetten|213|48.11,11.77
Shigu|48|26.87,99.96
Al Brouj|82|32.50,-7.19
Anklav|45|22.38,73.00
Clevedon|30|51.44,-2.86
Maesteg|752|51.61,-3.66
Ribeirão da Ilha|456|-27.70,-48.53
Freguesia do Ribeirao da Ilha|456|-27.72,-48.56
Anju|1|29.99,106.03
Sanjianzai|4|22.73,113.78
Taïbet|1373|33.09,6.39
La Felguera|944|43.31,-5.69
Guiseley|30|53.88,-1.71
Abrama|45|20.86,72.91
Mahdishahr|1280|35.71,53.35
Vakarai|1575|8.13,81.43
Soanindrariny|973|-19.90,47.23
Sitampiky|975|-16.67,46.10
Ampasimanolotra|795|-18.82,49.07
Laventille|2576|10.65,-61.50
Usangi|1086|-3.70,37.67
Usa River|496|-3.37,36.85
Hedaru|1086|-4.50,37.90
Nachingwea|1651|-10.37,38.76
Bagulā|65|23.34,88.64
Holzminden|580|51.83,9.45
Ţorqabeh|132|36.31,59.37
Corinth|131|33.15,-97.06
Sabunçu|128|40.44,49.95
Versmold|317|52.04,8.15
Solin|1349|43.54,16.49
Burunday|2195|43.36,76.85
Varennes|173|45.68,-73.43
Dinguiraye|1537|11.29,-10.71
Swellendam|61|-34.02,20.44
Zaouiet Sousse|1087|35.79,10.63
Mountlake Terrace|399|47.79,-122.31
Cassilândia|351|-19.11,-51.73
Laranjeiro|1520|38.66,-9.15
Chester|644|37.36,-77.44
Aytos|1122|42.70,27.25
São Simão|208|-18.99,-50.54
Mindouli|2105|3.10,18.51
Nixa|616|37.04,-93.29
Gunnaur|102|28.24,78.44
East Ridge|441|35.01,-85.25
Ji’an|1|29.16,105.75
Bordon|30|51.11,-0.86
Çermik|166|38.14,39.45
Santa Vitória|110|-18.84,-50.12
Germersheim|1080|49.21,8.37
Makakilo-Makaīwa Hills-Kunia|780|21.37,-158.07
Mäntsälä|460|60.63,25.32
Dugulubgey|1028|43.66,43.54
Chaudfontaine|1160|50.58,5.63
Pālakkodu|64|12.31,78.07
Gaya|59|11.86,9.00
Caracaraí|686|1.82,-61.13
Caterham|30|51.28,-0.08
Sindi|13|20.74,78.59
Carmo do Rio Claro|110|-20.97,-46.12
Harstad|2202|68.80,16.54
Santa Bárbara|111|-11.96,-38.98
Butiá|217|-30.12,-51.96
Tadmaït|1590|36.74,3.90
Chelora|369|11.89,75.44
Rajpur|148|21.94,75.14
Shama Junction|732|5.02,-1.66
Nāravārikuppam|64|13.19,80.18
Nova Xavantina|495|-14.66,-52.36
Langue|2546|13.62,-87.65
Guidonia|130|41.99,12.72
Koungneul Sossé|1990|13.97,-14.82
Geertruidenberg|1038|51.70,4.86
Shonai|1006|38.85,139.90
Marthandam|64|8.31,77.22
Basotu|1876|-4.37,35.08
Puerto Carreño|2504|6.19,-67.48
Goa|1203|13.70,123.49
Kataragama|2129|6.41,81.33
Roissy-en-Brie|141|48.79,2.65
Tornio|1896|65.85,24.15
Tambuwal|307|12.41,4.65
Valença do Piauí|363|-6.41,-41.75
Renens|1401|46.54,6.59
Brandýs nad Labem-Stará Boleslav|1854|50.19,14.66
Vinnamāla|177|13.91,79.91
El Grullo|219|19.81,-104.22
Sarauli|102|28.49,79.09
Acajete|180|19.11,-97.95
Adampur|191|31.43,75.71
Urussanga|456|-28.52,-49.32
Pad Idan|17|26.77,68.30
Plainview|131|34.18,-101.71
Badnāwar|148|23.02,75.23
Baena|444|37.62,-4.32
Bekily|1860|-24.22,45.32
Grayslake|113|42.34,-88.04
Agoura Hills|79|34.14,-118.77
Canacassala|468|-8.16,14.12
Berëzovka|299|56.04,93.13
Hola|2180|-1.48,40.03
Narangba|105|-27.20,152.96
Botevgrad|2445|42.91,23.79
Shōwa|1196|35.63,138.54
Dailekh|1323|28.84,81.71
Banga|191|31.19,75.99
Heli Mandi|232|28.34,76.76
Kurchaloy|883|43.20,46.09
Lumamē|627|10.25,37.93
Chelenko|638|9.40,41.56
Ādīs ‘Alem|638|9.03,38.40
Contamana|742|-7.33,-75.02
Ntungamo|1090|-0.88,30.26
Prenzlau|1212|53.32,13.86
Chincholi|33|17.47,77.42
Khomām|513|37.39,49.66
Hsipaw|1200|22.62,97.30
Kot Ghulam Muhammad|11|32.33,74.55
Acton|466|42.49,-71.43
Linda-a-Velha|579|38.71,-9.24
Dietikon|694|47.40,8.40
Echigawa|796|35.17,136.20
Sanford|1883|43.44,-70.77
Silver Firs|399|47.87,-122.16
Monte Santo de Minas|110|-21.19,-46.98
Alaplı|1610|41.18,31.39
Imouzzer Kandar|279|33.73,-5.01
Ayamonte|444|37.21,-7.41
Saint-Genis-Laval|572|45.70,4.79
Hauppauge|31|40.83,-73.20
Kīhei|780|20.76,-156.45
Whyalla|221|-33.03,137.56
New Jeshwang|803|13.45,-16.66
South El Monte|79|34.05,-118.05
Senanga|1562|-16.12,23.27
Hungund|33|16.06,76.06
Arvin|79|35.21,-118.83
Thaikkattussery|369|9.77,76.34
Bangawan|148|23.19,82.13
San Rafael|189|19.21,-98.76
Khot'kovo|1027|56.26,38.00
Catarina|122|-6.13,-39.88
Saint-Louis|930|47.59,7.56
Johnston|1115|41.67,-93.70
Kapasan|94|24.89,74.32
Hongbao|72|34.75,106.06
Cognac|963|45.70,-0.33
Gardner|719|38.81,-94.93
Vila-seca|182|41.11,1.15
Lathrop|79|37.82,-121.28
Fót|1836|47.62,19.19
Minas|789|21.49,-77.61
Altena|317|51.29,7.67
Ashland|467|42.19,-122.71
Valkeakoski|974|61.26,24.03
Sidney|346|40.28,-84.16
Birmingham|475|42.55,-83.21
Sālamedu|64|11.91,79.49
Sömmerda|1099|51.16,11.12
Alfafar|382|39.42,-0.38
Yongning|48|27.83,100.67
Unterhaching|213|48.07,11.62
Oraiókastro|850|40.73,22.92
Wallington|30|51.36,-0.15
Barpāli|267|21.19,83.59
Kisai|243|36.10,139.58
Moniquirá|1255|5.88,-73.57
Tai Wo Hau|819|22.37,114.12
Priyutovo|293|53.90,53.93
Tor Lupara|130|42.00,12.62
Husum|995|54.49,9.05
Gormi|148|26.60,78.51
Sweetwater|322|25.76,-80.37
Sahoua|729|5.06,-6.26
Bandariba|1479|12.09,-68.83
Begūn|94|24.98,75.00
Flores|187|-7.87,-37.97
Lajinha|110|-20.15,-41.62
Dūrā|1300|31.51,35.03
Douar Toulal|279|33.88,-5.60
Lawngtlai|888|22.53,92.90
Milwaukie|467|45.45,-122.64
Jiangkou|1|29.24,107.88
Nandri|94|26.31,73.10
Kamiichi|693|36.70,137.37
Dhing|334|26.47,92.47
Conselheiro Pena|110|-19.17,-41.47
Saint-Michel-sur-Orge|141|48.63,2.31
Bū’īn Zahrā|812|35.77,50.06
Maai Mahiu|526|-0.99,36.59
Mai|526|-0.98,36.59
Pájara|739|28.35,-14.11
Vadakarai Kīl Pidāgai|64|9.04,77.27
Obanazawa|1006|38.60,140.40
Novomichurinsk|557|54.04,39.75
Kriva Palanka|2577|42.20,22.33
Saclepea|1923|6.96,-8.84
East Millcreek|1107|40.70,-111.81
Maracena|444|37.21,-3.63
Montecchio Maggiore-Alte Ceccato|978|45.50,11.41
Grand Island|31|43.03,-78.96
Goole|30|53.70,-0.88
Nandaime|1691|11.76,-86.05
Kumakura|769|37.15,140.17
Yanagawamachi-saiwaichō|769|37.85,140.60
Clement Town|571|30.26,78.01
Union City|584|33.59,-84.54
Woodlawn|644|38.73,-77.12
Sandhurst|30|51.35,-0.79
Gazakh|2578|41.09,45.37
Conceição da Feira|111|-12.51,-39.00
Edosaki|946|35.95,140.32
Šuto Orizare|618|42.04,21.43
Mayuge|1563|0.46,33.48
Malaba|1563|0.64,34.26
Zaghouan|2475|36.40,10.14
Dargeçit|1347|37.55,41.72
Nijlen|563|51.16,4.67
Camaguán|1270|8.11,-67.61
Clarence-Rockland|103|45.55,-75.29
Piqua|346|40.14,-84.24
Falagueira|579|38.76,-9.23
Engelskirchen|317|50.99,7.41
Las Margaritas|503|16.31,-91.98
Polonne|931|50.12,27.51
Lomita|79|33.79,-118.32
Wanqiao Zhen|48|25.79,100.12
Byblos|1442|34.12,35.65
Nioro du Rip|881|13.75,-15.80
Haßloch|1080|49.36,8.26
San Juan de Aznalfarache|444|37.36,-6.04
Bothfeld|580|52.42,9.80
Halaç|1052|38.07,64.88
Cockeysville|517|39.48,-76.64
Carei|1552|47.68,22.47
Virú|304|-8.42,-78.75
Gustavsberg|210|59.33,18.39
Hiddenhausen|317|52.17,8.62
Longjumeau|141|48.69,2.29
Gostyń|559|51.88,17.01
Sonepur|267|20.83,83.92
Watté|729|4.94,-6.78
La Unión|147|5.97,-75.36
Fergus|103|43.71,-80.38
Easley|1379|34.83,-82.60
Vilassar de Mar|182|41.51,2.39
Kaikalūr|177|16.55,81.21
Orăştie|1861|45.83,23.20
Sortavala|921|61.71,30.71
Leerdam|743|51.89,5.09
Bad Berleburg|317|51.05,8.39
Capulhuac de Mirafuentes|189|19.19,-99.46
Akhnūr|229|32.90,74.73
Końskie|1190|51.19,20.41
Pleasantville|914|39.39,-74.52
Alībāg|13|18.65,72.88
Mino|708|35.53,136.92
Dombóvár|2331|46.38,18.14
Kāpren|94|25.41,76.07
Gaofeng|1|30.22,107.41
Liberal|719|37.04,-100.92
Shisui|327|35.72,140.27
Villiers|539|-27.03,28.60
Bressuire|963|46.84,-0.49
Palisades Park|914|40.85,-74.00
Bandar-e Gaz|1016|36.77,53.95
Bétera|382|39.59,-0.46
Muthukulam|369|9.22,76.46
Jenks|446|36.02,-95.97
Partizánske|1977|48.63,18.38
Tortiya|381|8.77,-5.69
Alīpur|18|28.80,77.13
Colleferro|130|41.73,13.00
Simpsonville|1379|34.74,-82.25
Latham|31|42.75,-73.76
Sant'Anastasia|349|40.87,14.40
Darien|1357|41.08,-73.47
Wülfrath|317|51.28,7.04
Heqing|97|19.53,109.63
Pleasant Prairie|534|42.55,-87.93
Elektrogorsk|1027|55.88,38.79
Harwich|30|51.94,1.28
San Lucas Sacatepéquez|2146|14.61,-90.66
Huaura|1214|-11.07,-77.60
Achampet|42|16.40,78.64
Saparmyrat Türkmenbaşy|1156|42.38,58.81
Ghorabandha|238|22.77,86.27
Katālem va Sādāt Shahr|985|36.89,50.70
Irosin|1203|12.70,124.03
Ennigerloh|317|51.84,8.03
Naas|318|53.22,-6.67
Port Alberni|459|49.24,-124.80
Aguadas|662|5.61,-75.46
Vrakuňa|677|48.14,17.21
Divino|110|-20.61,-42.15
Ancón|703|8.96,-79.55
Lĩnh Nam|34|20.98,105.89
Purranque|1012|-40.91,-73.16
Tchin Tabaradèn|1309|15.90,5.80
Koduvayur|369|10.69,76.66
São João Batista|343|-2.96,-44.81
Coligny|746|-26.33,26.32
Retiro|147|6.06,-75.50
Suntu|638|8.10,36.95
NoMa|440|38.90,-77.01
Vauréal|141|49.03,2.03
Çubuklu|6|41.10,29.08
Campestre|110|-21.71,-46.25
Lieto|1132|60.51,22.46
Allende|421|28.34,-100.85
Palo del Colle|854|41.06,16.70
Trofa|994|41.34,-8.56
Sāmalāpuram|64|11.07,77.20
Buftea|2389|44.56,25.95
Mountain Brook|1110|33.50,-86.75
Chambersburg|198|39.94,-77.66
Adrian|475|41.90,-84.04
Villeta|465|5.01,-74.47
Rongo|1835|-0.76,34.60
An Nāşirīyah|1328|32.63,12.87
Touih|729|5.26,-6.53
Chākia|183|26.42,85.05
Qaisumah|259|28.31,46.13
Jining|1961|28.22,94.85
Shek O|1315|22.23,114.25
Chek Chue|1315|22.22,114.21
Namioka|882|40.71,140.59
Makueni Boma|2579|-1.80,37.62
Xonacatlán|189|19.40,-99.53
Robīt|627|12.02,39.63
West Melbourne|322|28.07,-80.65
Lons-le-Saunier|1305|46.68,5.56
Surovikino|321|48.61,42.86
Wasaga Beach|103|44.52,-80.02
Esquipulas|1561|14.57,-89.35
Cachoeirinha|187|-8.49,-36.23
Jenzan|598|36.24,128.30
Wuqiao|1|30.78,108.46
Bozoum|2279|6.32,16.38
Vyškov|706|49.28,17.00
Gevgelija|2580|41.14,22.50
Mödling|2084|48.09,16.29
A Estrada|887|42.69,-8.49
Linstead|1367|18.14,-77.03
Aboisso Comoé|1433|5.74,-3.40
Edewecht|580|53.13,7.98
Qārah|1558|34.16,36.74
Shanghe|1|30.16,105.93
Ar Rayna|1783|32.72,35.32
Ploemeur|1061|47.74,-3.43
Rotterdam|31|42.79,-73.97
Lagny-sur-Marne|141|48.87,2.72
Chesham|30|51.70,-0.60
Métouia|1568|33.96,10.00
Lakeside|79|32.86,-116.92
Manlleu|182|42.00,2.28
Bhanjanagar|267|19.93,84.58
Kalihi Valley|780|21.36,-157.84
Vadāli|45|23.94,73.04
Bethany|467|45.56,-122.83
Paks|2331|46.62,18.86
Lake Worth Corridor|322|26.62,-80.10
Gerrards Cross|30|51.59,-0.56
Ndiyona|1799|-18.04,20.70
Heqian|1|31.41,108.47
Winter Gardens|79|32.83,-116.93
Oyo|2296|-1.17,15.97
Drăgăşani|1659|44.65,24.27
Carepa|147|7.76,-76.65
Balş|1924|44.35,24.10
Lockport|31|43.17,-78.69
Tervuren|563|50.82,4.51
Lebanon|346|39.44,-84.20
koppana Agrahara|33|12.86,77.67
Wade Hampton|1379|34.90,-82.33
Arroyo Seco|337|-33.15,-60.51
Sedan|930|49.70,4.94
Madattukkulam|64|10.56,77.37
Senago|235|45.58,9.13
Elele|142|5.10,6.81
Lawa|11|32.70,71.93
Maraú|111|-14.10,-39.01
Hockenheim|497|49.32,8.55
Gurmatkāl|33|16.87,77.39
Manhumirim|110|-20.36,-41.96
Murphy|131|33.02,-96.61
Fátima do Sul|351|-22.37,-54.51
Casanay|705|10.50,-63.42
Sligo|1712|54.27,-8.47
Ozorków|478|51.96,19.29
Coralville|1115|41.68,-91.58
Tibagi|156|-24.51,-50.41
Itupeva|14|-23.15,-47.06
Governador Mangabeira|111|-12.60,-39.04
Dhāriwāl|191|31.96,75.32
Stadtlohn|317|51.99,6.92
Geseke|317|51.64,8.51
Ensley|322|30.52,-87.27
Were Īlu|627|10.59,39.44
Jumunjin|814|37.89,128.83
Ea Drăng|663|13.20,108.21
Heide|995|54.20,9.10
Frameries|1160|50.41,3.90
Patuvilāyi|369|11.87,75.52
Moreni|1881|44.98,25.64
Vranov nad Topľou|1738|48.89,21.68
Stamford|30|52.65,-0.48
Talwandi Sābo|191|29.98,75.08
Dayal Pur|18|28.72,77.27
Casal di Principe|349|41.01,14.13
Bobrov|306|51.10,40.03
Stourport-on-Severn|30|52.34,-2.28
Jahāzpur|94|25.62,75.28
Ćuprija|253|43.93,21.37
Riverview|1709|46.05,-64.82
Sāvda|13|21.15,75.89
Genzano di Roma|130|41.71,12.69
Silvania|465|4.40,-74.39
Bad Rappenau|497|49.24,9.10
Gorseinon|752|51.67,-4.04
Coronel Vivida|156|-25.98,-52.57
Sapulpa|446|36.00,-96.11
Toktogul|1489|41.87,72.94
Chełmno|821|53.35,18.43
T’ongch’ŏn-ŭp|826|38.95,127.89
Ely|30|52.40,0.26
New Corella|165|7.59,125.82
Hashtrūd|230|37.48,47.05
Vadakakarai|369|10.17,76.20
Griffith|51|-34.29,146.05
Vogan|139|6.33,1.53
Viratnagar|94|27.44,76.18
Bergneustadt|317|51.02,7.66
Belsand|183|26.44,85.40
Sāmpla|232|28.78,76.77
Vasind|13|19.41,73.26
Morteros|143|-30.71,-62.01
Boudjima|1590|36.80,4.15
Chorfa|1866|36.37,4.33
Failsworth|30|53.50,-2.17
Paulistana|363|-8.14,-41.15
American Canyon|79|38.17,-122.26
Kishtwār|229|33.31,75.77
South San Jose Hills|79|34.01,-117.90
Makoua|2296|0.01,15.63
Belton|131|31.06,-97.46
Baar|2386|47.20,8.53
Liễu Giai|34|21.03,105.82
Nailsea|30|51.43,-2.76
Wenheng|66|25.67,116.75
Almoradí|382|38.11,-0.79
Takanosu|863|40.22,140.37
Ariel|2581|32.11,35.18
Yigo Village|2582|13.54,144.89
Michelena|894|7.96,-72.24
Daguan|1|29.25,106.98
Gainsborough|30|53.38,-0.77
Agoura|79|34.14,-118.74
Guía de Isora|739|28.21,-16.78
Acquaviva delle Fonti|854|40.90,16.84
Xincheng|72|34.67,103.59
Codlea|993|45.70,25.45
Mazinde|725|-4.80,38.22
Attibele|33|12.78,77.77
Achhnera|102|27.18,77.76
Kuchinarai|2016|16.54,104.05
Orly|141|48.75,2.39
Hythe|30|50.86,-1.40
Bhikkiwind Uttār|191|31.35,74.70
Floresta do Araguaia|215|-7.55,-49.71
Nytva|326|57.94,55.34
Gotse Delchev|1872|41.57,23.73
Baião|994|41.16,-8.03
Itapiúna|122|-4.56,-38.92
Werdau|530|50.74,12.38
Chillupār|102|26.28,83.51
Sheung Shui|969|22.52,114.12
Tilpat|232|28.47,77.33
Bijāwar|148|24.62,79.49
Bayville|914|39.91,-74.15
Rojales|382|38.09,-0.73
Mairena del Alcor|444|37.37,-5.75
Zhongshan|1|28.86,106.34
Bruchköbel|469|50.18,8.92
Komatipoort|747|-25.43,31.95
Wutongshu|40|38.18,106.28
Bekalta|1658|35.62,10.99
Cocalzinho de Goiás|208|-15.79,-48.78
Fröndenberg|317|51.48,7.77
Égkomi|2191|35.16,33.88
Mehdiabad|1176|40.50,49.85
Kercha|638|5.78,38.41
Lwakyomba|1090|1.12,31.40
Kaliro|1563|0.89,33.50
Nellimarla|177|18.16,83.45
Neira|662|5.17,-75.52
Westmount|173|45.48,-73.60
Pachino|471|36.72,15.09
Ushtobe|1534|45.25,77.98
Kirkland|173|45.45,-73.87
Giulianova|1511|42.75,13.97
El Estor|1616|15.53,-89.33
Elst|1238|51.92,5.84
Karia Ba Mohamed|279|34.37,-5.21
Baijiawan|72|34.70,105.29
Villa de San Diego de Ubaté|465|5.31,-73.82
Maham|232|28.97,76.29
Bang Pa-in|2071|14.23,100.58
Chernogolovka|1027|56.00,38.36
Arbutus|517|39.25,-76.70
Haramachi|583|33.77,132.79
San Buenaventura|421|27.06,-101.55
Hammond|760|30.50,-90.46
Peritoró|343|-4.38,-44.33
Nova Esperança do Piriá|215|-2.27,-46.97
Becerril|601|9.70,-73.28
Bagan Serai|410|5.01,100.54
Herborn|469|50.68,8.30
Laranjeiro|1848|37.07,-7.81
Târgu Neamţ|1604|47.20,26.37
Mīt Abū Ghālib|867|31.29,31.68
Chengjiao|72|33.39,104.92
Reçani|1615|31.28,-4.27
Karaçoban|407|39.34,42.10
Korkuteli|240|37.06,30.20
Flores|2382|16.92,-89.90
Gubkinskiy|1569|64.43,76.50
Cota|465|4.81,-74.10
Maniar|102|25.99,84.17
Kirguli|880|40.44,71.77
Ye-u|787|22.77,95.43
Sobinka|770|55.99,40.02
Jaral del Progreso|197|20.37,-101.06
Rama|2045|12.16,-84.22
Rovira|562|4.24,-75.24
San Martín|601|8.00,-73.51
Yellāpur|33|14.96,74.71
Schofield-Wheeler|780|21.48,-158.05
Purba Narsinghapur|20|23.94,90.31
Camborne|30|50.21,-5.30
Wainuiomata|740|-41.27,174.95
Mường Lay|1722|22.00,103.13
Kalach|306|50.42,41.02
Junqueirópolis|14|-21.51,-51.43
Rongxi|1|28.52,108.88
Paraisópolis|110|-22.55,-45.78
Bülach|694|47.52,8.54
Risca|752|51.61,-3.10
Keevallur|369|11.90,75.53
Nangli|191|31.69,74.89
São Joaquim do Monte|187|-8.43,-35.80
Libertyville|113|42.28,-87.95
Sarzana|519|44.11,9.96
Fara Department|1921|11.53,-2.77
San Pablo Jocopilas|1784|14.59,-91.45
Shilong|1|29.28,106.90
La Pobla de Vallbona|382|39.60,-0.55
Andorra la Vella|2583|42.51,1.52
Halewood|30|53.36,-2.83
Borgomanero|372|45.70,8.46
Nottuln|317|51.93,7.35
Jarājūs|630|25.87,32.76
Itatira|122|-4.53,-39.62
São Pedro|43|-22.42,-42.97
Nīmāj|94|26.15,74.00
Baud|267|20.84,84.33
Niablé|1433|6.66,-3.27
Aígio|1273|38.25,22.08
Miyata|194|33.71,130.65
Terrazas del Valle|160|32.49,-116.83
Tufānganj|65|26.32,89.67
Korochi|13|16.72,74.45
Pataudi|232|28.33,76.78
Secunda|747|-26.55,29.17
Burnie|990|-41.06,145.90
Dhārūr|13|18.82,76.11
Dolyna|1032|48.97,23.97
Lambari|110|-21.98,-45.35
Beitun|75|47.35,87.82
Albardón|1438|-31.44,-68.53
Uruçuca|111|-14.59,-39.28
Quickborn|995|53.73,9.91
eMkhomazi|87|-30.21,30.80
Taloc|620|10.57,122.90
Pittsburg|719|37.41,-94.70
Portsmouth|346|38.73,-83.00
Jaboticatubas|110|-19.51,-43.74
Kapsan-ŭp|1188|41.09,128.29
Camrose|245|53.02,-112.84
Pariyāram|369|12.06,75.32
Gyömrő|1836|47.43,19.40
Granite Bay|79|38.76,-121.16
Tartar|2584|40.34,46.93
Tīlīlī|627|10.85,37.02
French Rocks|33|12.50,76.67
Itajuípe|111|-14.68,-39.38
Charlestown|466|42.38,-71.06
Zishui|1|31.41,108.31
Louisville|425|39.98,-105.13
Tanhaçu|111|-14.02,-41.25
Maracás|111|-13.44,-40.43
Barra da Estiva|111|-13.63,-41.33
Potim|14|-22.84,-45.25
Suibara|393|37.85,139.23
Loudima|1601|-4.12,13.07
Cojímar|140|23.16,-82.30
Alloa|489|56.12,-3.79
Sukhodilsk|716|48.35,39.73
Timayy al Imdīd|492|30.94,31.53
Hong Lok Yuen|933|22.46,114.16
Mafemani|747|-24.79,31.08
Rio Formoso|187|-8.67,-35.16
Itororó|111|-15.12,-40.07
Darende|412|38.55,37.51
Humacao|2585|18.15,-65.83
Zhuoshui|1|29.30,108.77
Sensuntepeque|2586|13.88,-88.63
Newmarket|30|52.24,0.40
Ahīwāra|315|21.36,81.42
Bagua Grande|2368|-5.76,-78.44
Sainte-Marie|1687|14.78,-60.99
Northfield|697|44.46,-93.16
Kaynaşlı|1186|40.77,31.32
Rheinstetten|497|48.97,8.31
Rocky River|346|41.48,-81.84
Jaguaruna|456|-28.62,-49.03
Oberkirch|497|48.53,8.08
Raymore|616|38.80,-94.45
Schilde|563|51.24,4.58
Sokal|325|50.47,24.28
Barbosa|518|5.93,-73.62
Yende Millimou|1537|8.89,-10.17
Bāda|94|26.06,75.02
Sarwar|94|26.24,75.13
Middletown|1844|39.45,-75.72
Blaj|1916|46.18,23.92
Jindřichův Hradec|1657|49.14,15.00
Werdohl|317|51.26,7.77
Carcavelos|579|38.69,-9.32
Havelock|347|34.88,-76.90
Senden|317|51.86,7.48
Edavilangu|369|10.24,76.17
Tewkesbury|30|51.99,-2.16
Tombôco|1088|-6.81,13.33
Jhālu|102|29.34,78.23
Lindsay|103|44.35,-78.73
Cofradía|392|15.40,-88.15
Nördlingen|213|48.85,10.49
Mamfe|1072|5.75,9.31
Kihihi|1090|-0.75,29.70
Harvey|760|29.90,-90.08
Abaré|111|-8.72,-39.11
Sharīfābād|812|36.21,50.15
Mahājerān|590|34.05,49.43
Mwanza|353|-15.60,34.52
Paulo Ramos|343|-4.45,-45.24
Yellowknife|2587|62.45,-114.37
Guinguinéo|881|14.27,-15.95
Killannur|369|10.60,76.22
Mundra|45|22.84,69.72
Manay|165|7.21,126.54
Bombinhas|456|-27.15,-48.49
Riachão|343|-7.36,-46.62
Cuité|383|-6.48,-36.15
Yateley|30|51.34,-0.83
Castrovillari|1221|39.82,16.20
Hulu Yam Lama|380|3.45,101.64
Tubbergen|1333|52.41,6.78
Gardner|466|42.58,-72.00
Iisalmi|1477|63.56,27.19
Golden|425|39.76,-105.22
São José de Piranhas|383|-7.12,-38.50
Monte Azul|110|-15.15,-42.87
Avrankou|965|6.56,2.65
Byndoor|33|13.87,74.63
Chāpar|334|26.27,90.45
Tata|436|29.74,-7.97
Khombole|851|14.76,-16.69
Farrāshband|260|28.86,52.09
Santa Anita|219|20.55,-103.44
Cartersville|584|34.17,-84.80
Kondalampatti|64|11.63,78.12
Ashland|346|40.87,-82.32
Somoto|2588|13.48,-86.58
Przedmieście Oławskie|449|51.10,17.05
Bohumín|917|49.90,18.36
Oakleaf Plantation|322|30.17,-81.84
Bakoti|1634|13.43,-16.70
Boca Suno|2114|-0.70,-77.14
Pontarlier|1305|46.90,6.36
Wednesbury|30|52.55,-2.02
Farum|285|55.81,12.36
Naantali|1132|60.47,22.02
Friesoythe|580|53.02,7.86
Thị Trấn Nước Hai|1816|22.74,106.15
Affton|616|38.55,-90.33
Cañas|2154|10.43,-85.10
Senta|1108|45.93,20.08
Umm Shawkah|1004|13.32,33.77
Mělník|1854|50.35,14.47
Dalap-Uliga-Dorrit|2468|7.09,171.38
Saatlı|2589|39.93,48.37
Peterlee|30|54.76,-1.34
Maradong|707|2.08,111.62
Chamalières|572|45.77,3.07
Monguno|295|12.67,13.61
Yauco|2590|18.03,-66.85
Haldensleben I|1021|52.29,11.41
Aleksandrów Łódzki|478|51.82,19.30
Ramona|79|33.04,-116.87
Bogué|2591|16.59,-14.26
Kontich|563|51.13,4.45
Bawāni Khera|232|28.95,76.03
Celbridge|318|53.34,-6.54
Hardi|183|26.08,86.68
Velingrad|2014|42.03,23.99
Ālampālaiyam|64|11.36,77.77
Kanaya|396|34.82,138.13
Alcalde Díaz|703|9.12,-79.56
Bécédi-Brignan|1405|5.91,-4.01
Malaṅgawā|951|26.86,85.56
São Felipe|111|-12.85,-39.09
Elmwood Park|914|40.90,-74.12
Elko|477|40.83,-115.76
Chorozinho|122|-4.30,-38.50
Esmeralda|789|21.85,-78.12
Aragarças|208|-15.90,-52.25
Mahd adh Dhahab|247|23.50,40.88
Oroszlány|1895|47.49,18.31
Ndioum|992|16.51,-14.65
Fairview Park|907|22.47,114.05
Meylan|572|45.21,5.78
Buinsk|261|54.97,48.29
Nueva Gerona|2592|21.89,-82.81
Karachayevsk|1491|43.77,41.91
Umbri|13|20.71,77.03
Añatuya|997|-28.46,-62.83
Tomaszów Lubelski|809|50.45,23.42
Stoke|2026|-41.32,173.23
Ervália|110|-20.84,-42.66
Gersthofen|213|48.42,10.87
Wellington|64|11.37,76.78
Muriti|1218|-1.98,32.92
Ntandabale|136|-15.39,28.42
Hārij|45|23.69,71.91
Bet She’an|1783|32.50,35.50
Nogales|188|31.34,-110.93
Buri|14|-23.80,-48.59
Baras|345|14.52,121.27
Sebt Gzoula|323|32.11,-9.08
Žďár nad Sázavou|2081|49.56,15.94
Parma Heights|346|41.39,-81.76
La Cañada Flintridge|79|34.20,-118.19
Tsuruda|511|31.95,130.48
Strzelce Opolskie|1458|50.51,18.30
Matui|725|-4.80,38.25
Galeras|924|9.16,-75.05
Šaľa|1708|48.15,17.88
Raipur Domana|229|32.80,74.78
Zele|563|51.07,4.04
Aranyaprathet|2416|13.69,102.50
Judeida Makr|1783|32.93,35.16
Protaras|2191|35.01,34.06
Cirencester|30|51.72,-1.97
Hatvan|2035|47.67,19.68
Settūr|64|9.41,77.48
Requena|382|39.49,-1.10
Ōhara|327|35.25,140.39
Kwale|348|5.71,6.43
Mustang|446|35.38,-97.72
Rose Hill|644|38.79,-77.11
Fulu|1|30.65,107.97
Hernani|790|43.27,-1.98
Montceau-les-Mines|1305|46.67,4.37
Waluj Buzurg|13|19.80,75.23
Penukonda|177|14.08,77.59
Haiger|469|50.74,8.21
East Northport|31|40.88,-73.32
Srīnagar|571|30.22,78.78
Marina di Ardea-Tor San Lorenzo|130|41.55,12.54
Vlotho|317|52.17,8.86
Quiterianópolis|122|-5.84,-40.70
Azacualpa|2120|14.71,-88.09
San Lorenzo de Esmeraldas|1100|1.29,-78.84
Zülpich|317|50.69,6.65
Jaruco|1863|23.04,-82.01
Burqin|75|47.70,86.86
Algete|89|40.60,-3.50
Giengen an der Brenz|497|48.62,10.24
Stebnyk|325|49.30,23.55
Saperna Slobidka|99|50.40,30.53
Xo‘jaobod|414|40.67,72.56
Geyve|902|40.51,30.29
Glen Avon|79|34.01,-117.48
San Antonio de la Cal|988|17.03,-96.70
Blieskastel|1217|49.24,7.26
Pompéia|14|-22.11,-50.17
Boromo|1921|11.75,-2.93
Kataiya|183|26.57,84.08
Monserrato|1352|39.26,9.14
Sainte-Rose|2040|16.33,-61.70
Skive|909|56.57,9.03
Tegelen|1492|51.34,6.14
Uruburetama|122|-3.62,-39.51
Newquay|30|50.42,-5.07
Surajpur|315|23.21,82.87
Nirmāli|183|26.31,86.59
Berkel en Rodenrijs|364|51.99,4.48
Sulphur|760|30.24,-93.38
Shelby|347|35.29,-81.54
Thị Trấn Đất Đỏ|8|10.49,107.27
Ma Tau Wai|690|22.32,114.19
Takanabe|710|32.13,131.50
Greenville|2593|5.01,-9.04
Carolina|747|-26.07,30.11
Zestaponi|1414|42.11,43.03
Kojomkul|1837|42.87,74.44
Aspe|382|38.35,-0.77
Montville Center|1357|41.48,-72.15
Waghäusel|497|49.25,8.51
Mers el Kebir|390|35.73,-0.71
Shiozawa|393|37.04,138.85
Camarate|579|38.80,-9.13
Ferndale|475|42.46,-83.13
Las Vegas|1502|9.54,-68.63
Wittenberge|1212|53.00,11.75
Los Llanos de Aridane|739|28.66,-17.92
Halluin|1029|50.79,3.13
Puliyankannu|64|12.94,79.31
Levanger|1103|63.75,11.30
Monte Alegre de Minas|110|-18.87,-48.88
Hazel Grove|30|53.38,-2.12
Sredneuralsk|216|56.99,60.47
Morwa|45|22.90,73.84
Thiadiaye|851|14.42,-16.70
Adh Dhayd|171|25.29,55.88
Deán Funes|143|-30.42,-64.35
Najafshahr|522|29.39,55.72
Alor Gajah|520|2.38,102.21
Pāttyam|369|11.79,75.56
South Saint Paul|697|44.89,-93.03
Lalín|887|42.66,-8.11
Sampaloc|345|14.54,121.36
Medina|110|-16.22,-41.48
Frontino|147|6.77,-76.13
Lynn Haven|322|30.25,-85.65
Waldkirch|497|48.10,7.96
Sandown|30|50.65,-1.16
Lake Ronkonkoma|31|40.84,-73.13
Río Grande|1363|19.67,-70.77
Kaimori|148|23.38,79.74
Ukmerge|553|55.25,24.75
Thị Trấn Thất Khê|1161|22.26,106.47
Neu Wulmstorf|580|53.47,9.79
Millburn|914|40.72,-74.30
Apam|1119|5.29,-0.75
Mau|148|26.27,78.67
Iapala|404|-15.03,38.04
Regente Feijó|14|-22.22,-51.30
Riom|572|45.89,3.11
Pudussery West|369|10.79,76.73
Khulayş|63|22.16,39.32
Lexington|1379|33.98,-81.24
Huangshan|48|26.83,100.22
Murrysville|198|40.43,-79.70
Braine-le-Comte|1160|50.61,4.15
Cumberland|517|39.65,-78.76
Hessisch Oldendorf|580|52.17,9.25
Ajiki|327|35.83,140.23
La Orilla|416|18.00,-102.23
Chevilly-Larue|141|48.76,2.35
Cherepanovo|192|54.22,83.38
Mau Aimma|102|25.70,81.92
Chinnavādampatti|64|11.06,76.98
Belmonte|111|-15.86,-38.88
Stephenville|131|32.22,-98.20
Nidderau|469|50.24,8.87
Fālākāta|65|26.52,89.20
Colne|30|53.86,-2.17
Iiyama|751|36.85,138.37
Sekong|2594|15.35,106.72
Senec|677|48.22,17.40
Belen|714|36.49,36.19
Bailadores|879|8.25,-71.83
Porto Real do Colégio|311|-10.19,-36.84
Karlshamn|1888|56.17,14.86
Hadim|228|36.99,32.46
Schagen|418|52.79,4.80
Sūleswaranpatti|64|10.64,77.01
Tyrnyauz|1028|43.38,42.92
Kürten|317|51.05,7.27
Sunagawa|154|43.49,141.91
Oregon|346|41.64,-83.49
Eastmont|399|47.90,-122.18
Ādīs K’idamē|627|11.08,36.88
Mabare|1090|-0.97,30.45
Rrashbull|1178|41.32,19.51
Pindobaçu|111|-10.74,-40.36
Dhaurahra|102|28.00,81.09
Cornaredo|235|45.50,9.03
Timotes|879|8.98,-70.74
Colombia|1143|20.99,-77.43
Khairāgarh|102|26.94,77.82
Maksi|148|23.26,76.15
Beruri|135|-3.90,-61.37
Yotsutsuji|222|35.53,135.10
Mezcales|813|20.73,-105.28
Monroe|475|41.92,-83.40
Nova Hartz|217|-29.58,-50.90
Jijoca de Jericoacoara|122|-2.90,-40.45
Shemonaikha|839|50.63,81.91
Beloyarskiy|877|63.71,66.67
Barroso|110|-21.19,-43.98
Annur|64|11.24,77.11
Foso|1119|5.70,-1.29
Dārān|204|32.99,50.41
Coconut Grove|322|25.71,-80.26
West Mifflin|198|40.36,-79.87
Shilongba|48|26.58,101.36
Naranjos|670|21.35,-97.69
Pushchino|1027|54.83,37.61
Pulwama|229|33.87,74.90
Târgu Secuiesc|2082|46.00,26.13
Sirumugai|64|11.32,77.01
Lyman|354|48.99,37.81
Zhosaly|774|45.49,64.08
El Pedregal|278|-16.36,-72.19
Emirdağ|999|39.02,31.15
Croulebarbe|141|48.81,2.35
Schroeder|456|-26.41,-49.07
Lucélia|14|-21.72,-51.02
Singānuram|42|18.82,79.50
Kasongo-Lunda|2595|-6.48,16.82
Hongqiao|48|27.43,100.80
Rayevskiy|293|54.06,54.93
Chalfont Saint Peter|30|51.61,-0.56
Dergaon|334|26.70,93.97
Boussu|1160|50.43,3.79
Guézon|1025|6.74,-7.12
Tuqiang|22|52.90,122.77
Ponta Delgada|2596|37.74,-25.67
Shimosuwa|751|36.07,138.08
Rensha|1|30.05,107.59
Hidrolândia|122|-4.41,-40.40
Cheppad|369|9.23,76.47
Isil’kul’|281|54.91,71.27
Ternate|345|14.29,120.72
Nsunga|1369|-1.14,31.39
Buxton|30|53.26,-1.91
Torit|2103|4.41,32.57
Cranbrook|459|49.50,-115.77
Corabia|1924|43.78,24.50
Rastede|580|53.25,8.20
Khowai|712|24.08,91.60
Sing Buri|2597|14.89,100.40
Puerto Leguízamo|1984|-0.19,-74.78
Govardhan|102|27.50,77.46
Gilly|1160|50.42,4.48
Abba|1834|5.33,15.15
Saraipali|315|21.32,83.01
Mahembe|1256|-2.24,29.29
Mill Creek|399|47.86,-122.20
Paravai|64|9.96,78.07
Barañáin|1129|42.81,-1.68
Sürmene|1022|40.91,40.13
Pace|322|30.60,-87.16
San Giovanni Lupatoto|978|45.38,11.04
‘Inak|259|26.52,50.03
Hebian|1|29.66,106.20
Glazoué|2190|7.97,2.22
Frascati|130|41.81,12.68
Belfast|747|-25.69,30.04
Calatayud|443|41.35,-1.64
Miamisburg|346|39.64,-84.29
Tolú Viejo|924|9.45,-75.44
Wachtberg|317|50.63,7.10
Cormano|235|45.55,9.16
Emiliano Zapata|775|17.74,-91.77
Gabane|1699|-24.67,25.78
Ampthill|30|52.03,-0.50
Salgado|455|-11.03,-37.48
Flörsheim|469|50.01,8.43
Karuizawa|751|36.35,138.63
Bukit Beruntung|380|3.42,101.56
Palm Valley|322|30.18,-81.39
Rolla|616|37.95,-91.77
Tukwila|399|47.47,-122.26
Schwanewede|580|53.22,8.59
Raalte|1333|52.39,6.28
Viadana|235|44.94,10.52
Chitipa|1005|-9.70,33.27
Presidente Getúlio|456|-27.05,-49.62
Mössingen|497|48.41,9.05
Khalāri|238|23.65,85.01
Qīr|260|28.48,53.03
Katwijk aan Zee|364|52.20,4.40
Queensdale|305|-31.87,26.98
Rāya|102|27.56,77.79
Gawler|221|-34.60,138.75
Heusweiler|1217|49.34,6.93
Tupanciretã|217|-29.08,-53.84
Trezzano sul Naviglio|235|45.42,9.06
Batang Berjuntai|380|3.38,101.42
Liubotyn|231|49.95,35.93
Cassanguidi|1009|-7.48,21.30
Ganvié|737|6.46,2.39
Turmalina|110|-17.29,-42.73
Campinas|456|-27.59,-48.61
Matari (Kwango)|2595|-6.16,17.64
Riehen|1236|47.58,7.65
Varadero|1361|23.16,-81.24
Brøndbyvester|285|55.65,12.41
Az Zaynīyah Qiblī|679|25.75,32.68
Natahoyo|944|43.54,-5.68
Golwayn|608|6.51,45.83
Portslade|30|50.84,-0.22
Kingswinford|30|52.50,-2.17
Hampton|30|51.41,-0.37
Bowthorpe|30|52.64,1.22
Kempston Hardwick|30|52.09,-0.50
Bedugul|450|-8.45,115.59
Sawar|94|25.76,75.22
Pāmūru|177|15.10,79.41
Powai|13|19.12,72.90
Surian|260|30.46,53.65
Abrīsham|204|32.56,51.57
Sambiase|1221|38.97,16.28
Lavinio|130|41.50,12.59
Judita|527|32.41,35.71
Ogembo|1553|-0.80,34.73
Bsharri|1054|34.25,36.01
Castries|2598|14.00,-61.01
Pelabuhan Klang|380|3.00,101.39
Batu Feringgi|1065|5.47,100.25
Kampung Selang|367|2.35,102.88
Kampung Hutan Arau|1917|6.43,100.28
Tropicana Indah|380|3.14,101.59
Desa Petaling|223|3.08,101.71
Stadskanaal|1017|52.99,6.95
Surkhpur|11|32.72,74.45
Sook Kalan|11|32.60,74.15
Wesoła|178|52.25,21.22
Zavety Il’icha|1027|56.04,37.85
Khosta|357|43.51,39.87
Elektrougli|1027|55.72,38.21
Andreyevskoye|1027|55.55,37.93
Dagomys|357|43.67,39.67
Vnukovo|19|55.61,37.30
Vrangel’|502|42.73,133.08
Abyei|1577|9.60,28.43
Limhamn|761|55.58,12.95
Sungai Simpang|52|1.44,103.83
Diinsoor|1443|2.41,42.98
Baki|507|9.89,43.39
Muheza|725|-5.17,38.78
Mikumi|623|-7.40,36.98
Makuyuni|496|-3.55,36.10
Kiratu|496|-3.33,35.67
Tandahimba|1392|-10.75,39.63
Ruangwa|1651|-10.07,38.93
Matongo|1218|-1.47,34.52
Iryango|1090|-0.97,30.60
New Caney|131|30.16,-95.21
Sultonobod|414|40.76,72.98
Charlotte Amalie|2599|18.34,-64.93
Vinhomes Royal City|34|21.00,105.82
Franschhoek|61|-33.91,19.12
Hambantota|1660|6.12,81.12
Stenløse|285|55.77,12.20
Kunkujang|1634|13.39,-16.67
DeBary|322|28.88,-81.31
Bornem|563|51.10,4.24
Ciudad Miguel Alemán|516|26.40,-99.03
Cantagalo|43|-21.98,-42.37
Belonia|712|23.25,91.45
Lyndhurst|914|40.81,-74.12
Cuemba|773|-12.15,18.08
Anak|859|38.51,125.49
Lake Zurich|113|42.20,-88.09
Germantown|534|43.23,-88.11
Golungo Alto|1294|-9.13,14.77
San Juan de Urabá|147|8.76,-76.53
Fomento|1464|22.10,-79.72
Evaz|260|27.76,54.00
Arewusitang|75|43.80,81.52
Sueyoshichō-ninokata|511|31.65,131.02
Bryant|1148|34.60,-92.49
Eustis|322|28.85,-81.69
Universal City|131|29.55,-98.29
Chaparral|562|3.72,-75.48
Balen|563|51.17,5.17
Castilho|14|-20.87,-51.49
Nykøbing Falster|2041|54.77,11.87
Vazante|110|-17.99,-46.91
Kratié|1911|12.49,106.02
Nu‘ayjah|798|25.25,51.53
Huy|1160|50.52,5.23
Hirokawa|194|33.24,130.55
Takhatpur|315|22.13,81.87
Newburg|490|38.16,-85.66
Cranendonck|1038|51.30,5.59
Pionki|178|51.48,21.45
Johnstown|198|40.33,-78.92
Colfontaine|1160|50.41,3.86
Sullya|33|12.56,75.39
Kollo|2218|13.30,2.34
Yessentukskaya|664|44.03,42.87
Romorantin-Lanthenay|1383|47.37,1.75
Socastee|1379|33.68,-79.00
Buesaco|728|1.38,-77.16
Kampong Thom|2556|12.71,104.89
Bni Bouayach|309|35.11,-3.84
Biskupin-Sępolno-Dąbie-Bartoszowice|449|51.11,17.09
Dumbarton|489|55.94,-4.57
Richmond|2600|-41.33,173.18
Vondrozo|2215|-22.82,47.28
Rubiataba|208|-15.16,-49.80
Mantes-la-Ville|141|48.97,1.70
Oyugis|2162|-0.51,34.73
Bhusawar|94|27.04,77.05
Ypsilanti|475|42.24,-83.61
Chunchupally|42|17.52,80.60
Charthāwal|102|29.55,77.59
North Bellmore|31|40.69,-73.53
Siswā Bāzār|102|27.15,83.76
Araçoiaba|187|-7.79,-35.09
Gaeta|130|41.21,13.57
King of Prussia|198|40.09,-75.40
Hayesville|467|44.99,-122.98
Cândido Mendes|343|-1.45,-45.73
Bīrpur|183|26.51,87.01
Vianen|743|51.99,5.09
Cortlandt Manor|31|41.28,-73.87
Novo Airão|135|-2.62,-60.94
Filadelfia|2601|-22.34,-60.03
Warrensburg|616|38.76,-93.74
Pertuis|362|43.69,5.50
Kandalloor|369|9.18,76.47
Tai Wai|596|22.37,114.18
Sīāhkal|513|37.15,49.87
Mokena|113|41.53,-87.89
Zonhoven|563|50.99,5.37
Dhanaula|191|30.28,75.57
Yeniseysk|299|58.45,92.17
Qaryat Sulūq|411|31.67,20.25
Morsang-sur-Orge|141|48.66,2.35
Norwood|346|39.16,-84.46
Livramento do Brumado|111|-13.65,-41.85
Poulton-le-Fylde|30|53.83,-2.98
La Paz|1856|-34.76,-56.23
Usman’|585|52.04,39.73
Thambon Na Mueang|1394|14.06,101.37
Laboulaye|143|-34.13,-63.39
Dhoro Naro|17|25.50,69.57
Yur’yev-Pol’skiy|770|56.50,39.68
Brough|30|53.73,-0.57
L.A.Sagaram|177|13.90,79.89
Umirim|122|-3.68,-39.35
Sarigam INA|45|20.29,72.85
Bonney Lake|399|47.18,-122.19
Kanjiramkulam|369|8.36,77.05
Kébémer|1549|15.37,-16.43
Chebli|818|36.58,3.01
Blansko|706|49.36,16.64
Anūppur|148|23.10,81.69
Dickinson|131|29.46,-95.05
Hörstel|317|52.30,7.59
Moirāng|926|24.50,93.78
Mar’ina Gorka|1420|53.51,28.15
Vesoul|1305|47.63,6.14
Vevey|1401|46.46,6.84
Khalīfān|193|36.61,44.40
Saynshand|2602|44.88,110.12
Saint-Lazare|173|45.40,-74.13
Clifton|425|39.09,-108.45
Wandlitz|1212|52.74,13.46
Náousa|850|40.63,22.07
Entroncamento|2091|39.47,-8.47
Nueva Bolivia|879|9.14,-71.09
Málaga|518|6.70,-72.73
Seddouk|1244|36.55,4.69
Nattappettai|64|12.82,79.75
Hlohovec|1932|48.43,17.80
Phibun Mangsahan|1490|15.24,105.23
Dübendorf|694|47.40,8.62
Gembu|1525|6.73,11.26
Bāli|94|25.20,73.29
Lealman|322|27.82,-82.68
Zinjibār|2603|13.13,45.38
Andirá|156|-23.05,-50.23
Ubaíra|111|-13.27,-39.66
Bokajān|334|26.02,93.78
Ingabu|1035|17.81,95.27
Dareda|1876|-4.22,35.55
Telavi|2604|41.92,45.47
Saint-Jean-de-Braye|1383|47.91,1.98
Kempston|30|52.12,-0.50
Rānikhet|571|29.64,79.43
Penzance|30|50.12,-5.54
Les Pennes-Mirabeau|362|43.41,5.31
Sirka|238|23.65,85.43
Dhaunkal|11|32.41,74.14
Steinhagen|317|52.00,8.40
Băicoi|1226|45.03,25.85
Brezno|1807|48.80,19.64
Boriavi|45|22.61,72.93
Madalena|122|-4.86,-39.58
Lagoa do Itaenga|187|-7.94,-35.29
Llazicë|1260|42.56,20.76
Ibirama|456|-27.06,-49.52
Waikīkī|780|21.29,-157.84
Wujian|1|29.18,105.83
Alhama de Murcia|621|37.85,-1.43
Dinnington|30|53.37,-1.20
Gazaoua|762|13.53,7.91
Hermosa Beach|79|33.86,-118.40
L'Île-Bizard–Sainte-Geneviève|173|45.49,-73.90
Līkak|1639|30.89,50.09
Warragul|53|-38.16,145.93
Sarāt ‘Abīdah|734|18.09,43.13
Bad Friedrichshall|497|49.23,9.22
Enger|317|52.14,8.56
Monino|1027|55.84,38.19
Fengle|1|31.19,108.41
Selden|31|40.87,-73.04
Tías|739|28.96,-13.65
Aurād|33|18.25,77.42
Beyla|1066|8.69,-8.65
Paris 02 Bourse|141|48.87,2.34
Sankaraperi|64|8.84,78.11
Selangau|707|2.52,112.33
Clemmons|347|36.02,-80.38
Itarantim|111|-15.66,-40.07
Santa Luzia do Pará|215|-1.52,-46.90
Beolgyo|928|34.85,127.34
West Chester|198|39.96,-75.61
Evergreen Park|113|41.72,-87.70
Bad Waldsee|497|47.92,9.75
Pacol|620|10.45,122.82
Southbury|1357|41.48,-73.21
Bahía Honda|1852|22.90,-83.16
Paredes|994|41.20,-8.33
Kulu|1250|31.96,77.11
Ho Man Tin|690|22.32,114.18
İskilip|950|40.74,34.47
Yisilamu'awati|75|37.58,80.18
Kalinjur|64|12.95,79.13
Vila Rica|495|-10.01,-51.12
Chetput|64|12.46,79.35
Yorito|1486|15.07,-87.28
Cunduacán|775|18.07,-93.17
Capesterre-Belle-Eau|2040|16.04,-61.56
Peto|273|20.13,-88.92
Doka|758|13.52,35.77
Baldwin|198|40.34,-79.98
Rio Verde de Mato Grosso|351|-18.92,-54.84
Kusa|272|55.35,59.44
Kolavallúr|369|11.75,75.62
Huntsville|103|45.33,-79.22
Cinkansé|1640|11.12,0.01
Nshamba|1369|-1.80,31.55
General Mosconi|573|-22.60,-63.81
Florencia|1381|22.15,-78.97
Sonāri|334|27.02,95.02
Paikeqi|75|38.55,77.21
Beni Mester|1249|34.87,-1.42
Marblehead|466|42.50,-70.86
Norton|466|41.97,-71.19
Onsŏng|830|42.96,129.99
Plattsburgh|31|44.70,-73.45
Sawankhalok|2230|17.32,99.83
Xinglong|72|34.04,105.34
Goygol|2605|40.59,46.32
Lirang|1|30.68,107.63
Vera|337|-29.46,-60.21
Xambabazar|75|36.89,81.51
North Salt Lake|1107|40.85,-111.91
Minamishibetsuchō|154|44.15,142.37
Alcúdia|658|39.85,3.12
Bandar Putra Kulai|367|1.65,103.63
Hayrabolu|1149|41.21,27.11
Itaparica|111|-12.89,-38.68
Cluses|572|46.06,6.57
Levin|1679|-40.63,175.28
Deoraniān|102|28.63,79.48
Ibicoara|111|-13.41,-41.29
Picassent|382|39.36,-0.46
Rosignano Solvay-Castiglioncello|756|43.39,10.44
Araripe|122|-7.21,-40.14
Banī Na‘īm|1300|31.52,35.16
Jericho|1300|31.87,35.45
Ban Khlong Bang Ramat|58|13.77,100.43
Sand Springs|446|36.14,-96.11
Ayla Patakata|1152|22.22,90.21
Bordj Zemoura|1312|36.27,4.86
Palmeirândia|343|-2.65,-44.90
Kolāras|148|25.22,77.61
Time|1338|58.73,5.70
Ranot|1193|7.78,100.32
Chinna Āndānkovil|64|10.95,78.07
Şile|6|41.18,29.61
Raval|45|21.92,69.48
Gheorgheni|2274|46.72,25.60
Chāndūr|13|20.81,77.98
Chodzież|559|53.00,16.92
Painesville|346|41.72,-81.25
Massy|1489|41.06,72.63
Assebroek|563|51.19,3.26
Meyrin|1154|46.23,6.08
Fuyun|75|46.99,89.52
Vulcan|1861|45.38,23.27
Bourg-lès-Valence|572|44.95,4.89
Tabarka|2067|36.95,8.76
Yomra|1022|40.95,39.86
Slovyansk|354|48.85,37.60
Cheung Chau|1538|22.21,114.03
Diamond Head / Kapahulu / Saint Louis Heights|780|21.28,-157.81
Palabana|136|-15.45,28.53
An-Najaylah|1242|31.41,26.58
Marchena|444|37.33,-5.42
Finglas|318|53.39,-6.30
Kannānkurichchi|64|11.70,78.18
Câmpulung Moldovenesc|1727|47.53,25.57
Kattanam|369|9.18,76.56
Ghatkesar|42|17.45,78.68
Eitorf|317|50.77,7.45
Kogota|298|38.55,141.05
Borgaon|13|20.72,78.60
Novate Milanese|235|45.53,9.14
Karachev|671|53.12,34.98
Greenfield|466|42.59,-72.60
Simonésia|110|-20.12,-42.00
Sendamangalam|64|11.28,78.23
Talitay|252|7.03,124.70
Villefontaine|572|45.61,5.15
Kaltenkirchen|995|53.83,9.96
Três Barras|456|-26.11,-50.32
Pickerington|346|39.88,-82.75
Chhāpar|94|27.82,74.44
Calvillo|429|21.85,-102.72
Ortaca|1664|36.84,28.76
Udangudi|64|8.43,78.03
Monção|2169|42.08,-8.48
Kivsharivka|231|49.63,37.68
New Canaan|1357|41.15,-73.49
Günzburg|213|48.46,10.28
Saint-Gratien|141|48.97,2.29
Inza|487|53.85,46.35
Albany|79|37.89,-122.30
Tirumeshi|64|13.05,80.06
Snellville|584|33.86,-84.02
Galapa|271|10.90,-74.89
Yamata|243|36.08,139.37
Kerūr|33|16.01,75.55
Gua Musang|528|4.88,101.97
Les Pavillons-sous-Bois|141|48.91,2.51
Verukulambu|64|8.30,77.29
Caraúbas|358|-5.79,-37.56
Alhandra|383|-7.44,-34.91
Wote|2579|-1.78,37.63
Huissen|1238|51.94,5.93
Reykjanesbær|2606|64.00,-22.56
Seminyih|380|2.95,101.85
Vaalwater|940|-24.30,28.11
Bad Schwartau|995|53.92,10.70
Altotonga|670|19.77,-97.25
Sparta|914|41.03,-74.64
Rosolini|471|36.82,14.95
Shui Chuen O|596|22.37,114.20
Shāhpur|148|21.24,76.23
Fontainebleau|141|48.41,2.70
Castelo do Piauí|363|-5.32,-41.55
Columbia Heights|697|45.04,-93.26
Holtsville|31|40.82,-73.05
Petrovsk-Zabaykal’skiy|785|51.28,108.85
Muramatsu|393|37.69,139.17
Jhinjhāna|102|29.52,77.22
‘Alī al Gharbī|833|32.46,46.69
Karnobat|1122|42.65,26.98
Sam Roi Yot|1469|12.27,99.87
Kumbhrāj|148|24.37,77.05
Natona|1152|22.05,90.03
La Ermita|197|21.15,-101.73
Lichuan Zhen|72|34.25,104.32
Bellshill|489|55.82,-4.02
Hem|1029|50.65,3.19
Khangarh|11|29.91,71.16
Lochristi|563|51.10,3.83
Yonabaru|852|26.20,127.75
Sarai Naurang|62|32.83,70.78
Ikungi|1050|-5.13,34.77
Suárez|847|2.95,-76.70
Nogent-sur-Oise|1029|49.27,2.47
Bareja|45|22.85,72.59
Zhukovka|671|53.53,33.73
Bléniméouin|1025|7.13,-7.18
Vadakku Viravanallur|64|8.70,77.52
Salmon Creek|399|45.71,-122.65
Tamuning-Tumon-Harmon Village|2607|13.49,144.78
Mokēri|369|11.78,75.57
Le François|1687|14.62,-60.90
Samrāla|191|30.84,76.19
Pokok Sena|552|6.17,100.52
Sinchu Alagi|1634|13.37,-16.68
Jakobstad|1853|63.67,22.70
Obudu|555|6.67,9.16
Alagir|865|43.04,44.22
San Cristóbal Verapaz|1120|15.37,-90.48
Rafael Jambeiro|111|-12.41,-39.50
Antrim|788|54.72,-6.21
Bieruń|901|50.09,19.09
Bikin|494|46.81,134.25
Baq‘ā’|501|27.91,42.39
Jambes|1160|50.46,4.87
Jūnāgarh|315|19.86,82.93
Buriti dos Lopes|363|-3.17,-41.87
La Crescenta-Montrose|79|34.23,-118.24
Sevan|2608|40.55,44.95
Keszthely|1937|46.77,17.24
Leek|1017|53.16,6.38
Spanish Lake|616|38.79,-90.22
Banderilla|670|19.59,-96.94
Zinguédéssé|121|12.25,-1.58
Jatibonico|1464|21.94,-79.17
Nalco|267|20.87,85.18
Miracatu|14|-24.28,-47.46
Bo‘ka|1194|40.81,69.19
Zhongzhai|72|33.19,104.42
Bagnols-sur-Cèze|582|44.16,4.62
Dekoa|2369|6.32,19.08
Willmar|697|45.12,-95.04
Guacarí|123|3.76,-76.33
Yajiang|1|29.45,107.37
Kotu|803|13.46,-16.71
Cachoeira do Piriá|215|-1.76,-46.55
Kirkintilloch|489|55.94,-4.15
Qingfeng|1|29.34,105.83
Tysons|644|38.92,-77.23
Beni Yakhlef|82|33.68,-7.34
Kotel’nikovo|321|47.63,43.14
Samuyuzi|75|43.72,81.86
Ampére|156|-25.91,-53.47
Forest Lake|697|45.28,-92.99
San Tin|907|22.50,114.07
Gombi|632|10.17,12.74
Banyoles|182|42.12,2.77
Baao|1203|13.45,123.37
Chignahuapan|180|19.84,-98.03
Fenoarivo Be|2136|-18.43,46.57
Varkaus|1477|62.32,27.87
Keynsham|30|51.41,-2.50
Badi|148|23.04,78.08
Borodino|299|55.91,94.91
Mishōhirajō|583|32.96,132.57
San Juan Zitlaltepec|189|19.81,-99.15
Podporozh’ye|1689|60.91,34.16
Nyahuka|1090|0.68,29.99
Băileşti|1045|44.02,23.35
Charipara|712|23.81,91.25
Mankono|1592|8.06,-6.19
Seferihisar|100|38.20,26.84
Resubelpara|1374|25.90,90.61
Palmital|14|-22.79,-50.22
Kuraymah|2003|18.55,31.85
Lichtenvoorde|1238|51.99,6.57
Heyan|1|31.36,108.67
Bethany|446|35.52,-97.63
Sungai Jawi|1065|5.20,100.49
Achocalla|146|-16.57,-68.15
Jājarm|1192|36.95,56.38
Earl Shilton|30|52.58,-1.32
Kalmeshwar|13|21.23,78.92
Jharoda Kalān|18|28.65,76.95
Arroyito|143|-31.42,-63.05
Ghardimaou|2067|36.45,8.44
El Soberbio|868|-27.30,-54.20
San Francisco|607|15.36,120.84
Montclair|644|38.61,-77.34
Moguer|444|37.28,-6.84
Galatina|854|40.17,18.17
Engenheiro Coelho|14|-22.49,-47.21
El Arahal|444|37.26,-5.55
Nakło nad Notecią|821|53.14,17.60
Vargem Alta|574|-20.67,-41.01
Ostashkov|684|57.15,33.11
Chubek|1112|37.61,69.71
Ncotshane|87|-27.34,31.58
Lynbrook|31|40.65,-73.67
Yaransk|588|57.30,47.87
Lāwar Khās|102|29.11,77.78
Orchards|399|45.67,-122.56
Tomba kanssa|1089|11.72,-10.19
Nanyamba|1392|-10.68,39.83
Schmalkalden|1099|50.72,10.44
Bad Driburg|317|51.73,9.02
Água Branca|311|-9.26,-37.94
Srīrāmnagar|42|17.27,78.26
Caraí|110|-17.19,-41.69
Payson|1107|40.04,-111.73
Monforte de Lemos|887|42.52,-7.51
Diamante|1007|-32.07,-60.64
Trostyanets|982|50.48,34.97
Dingshi|1|28.78,108.55
Neftegorsk|283|52.80,51.17
San Isidro|739|28.08,-16.56
Kiliya|350|45.44,29.26
West Saint Paul|697|44.92,-93.10
Madisonville|490|37.33,-87.50
Pattan|229|34.16,74.56
Mulakumūd|64|8.27,77.29
Poperinge|563|50.85,2.73
Herceg Novi|2609|42.45,18.54
Fukumitsu|693|36.56,136.87
Carnaíba|187|-7.81,-37.79
Waldbröl|317|50.88,7.62
Tadjoura|2610|11.79,42.88
Krasnystaw|809|50.98,23.17
Teltow|1212|52.40,13.28
Bāgbahra|315|21.05,82.39
Ibi|708|35.48,136.57
Birnin Gaouré|1765|13.08,2.91
Kibakwe|408|-6.72,36.37
Ives Estates|322|25.96,-80.18
Langgar|75|36.70,81.50
Gharo|17|24.74,67.59
Bhadrapur|1018|26.54,88.09
Ipanema|110|-19.80,-41.71
Pauini|135|-7.71,-66.98
Chabet el Ameur|1999|36.64,3.69
Kujang-ŭp|900|39.87,126.03
Reẕvānshahr|513|37.55,49.14
Selma|1110|32.41,-87.02
Pontedera|756|43.66,10.63
Kovdor|804|67.57,30.48
Vaalbank|747|-25.15,28.86
Vīsāvadar|45|21.34,70.75
Negotino|2611|41.48,22.09
Loznica|253|44.53,19.24
Yuzhnyy|485|53.25,83.69
São José da Coroa Grande|187|-8.90,-35.15
Pināhat|102|26.88,78.38
Kuala Pilah|750|2.74,102.25
Papillion|606|41.15,-96.04
Gorodishche|321|48.80,44.47
Murrupula|404|-15.46,38.68
Henichesk|1894|46.17,34.81
Ijevan|2612|40.88,45.15
Al Qarārah|700|31.37,34.34
Kozel’sk|802|54.04,35.77
Magamaga|1563|0.52,33.35
Buhimba|1090|1.35,31.31
Djakotomé|2209|6.90,1.72
Wisch|1238|51.93,6.42
Nunspeet|1238|52.38,5.79
Tūnis|956|26.61,31.69
Los Álamos|1078|-37.63,-73.46
Pennādam|64|11.40,79.24
Proletarsk|290|46.70,41.72
Kyauktaw|1228|20.84,92.98
Teminabuan|1094|-1.44,132.01
Pljevlja|2613|43.36,19.36
Montgomery|113|41.73,-88.35
Sint-Katelijne-Waver|563|51.07,4.53
Nainwa|94|25.77,75.85
Rameswaram|177|14.74,78.54
Badger|895|64.80,-147.53
Adwick le Street|30|53.57,-1.18
Hoveyzeh|378|31.46,48.07
Ban Dung|1437|17.70,103.26
Seymour|360|38.96,-85.89
Daro|707|2.52,111.43
Lake Shore|517|39.11,-76.48
Kurikka|1884|62.62,22.42
Barrancas|474|8.70,-62.20
Baolong|1|30.94,110.01
Piedade|1520|38.67,-9.16
Maposeni|904|-10.58,35.40
Malabanban Norte|345|13.95,121.43
Lebach|1217|49.41,6.91
Akhtyrskiy|357|44.85,38.30
Jānsath|102|29.33,77.85
Couëron|832|47.21,-1.72
Santrampur|45|23.19,73.90
Weybridge|30|51.37,-0.46
Sil-li|659|39.49,125.47
Fāẕelābād|1016|36.90,54.75
Richha|102|28.69,79.52
Bhāyāvadar|45|21.86,70.25
Polonuevo|271|10.78,-74.85
Ishøj|285|55.62,12.35
McKeesport|198|40.35,-79.86
Pinecrest|322|25.67,-80.31
Poggiomarino|349|40.80,14.54
Weirton Heights|2106|40.41,-80.54
Port Angeles|399|48.12,-123.43
Gulou|1|30.18,106.17
Terrace|459|54.52,-128.60
Irlam|30|53.44,-2.42
Miguelópolis|14|-20.18,-48.03
Ochtrup|317|52.21,7.19
North Battleford|959|52.78,-108.30
Freguesia|43|-22.79,-43.17
Écully|572|45.77,4.78
Longkong|1|30.04,107.91
Schwalmtal|317|51.22,6.27
Hazel Dell|399|45.67,-122.66
Salcajá|1225|14.88,-91.46
Chessington|30|51.36,-0.30
Salmon Arm|459|50.70,-119.27
Trecate|372|45.43,8.74
Angleton|131|29.17,-95.43
Alton|30|51.15,-0.97
Aistala|65|23.18,88.58
Xitole|2344|11.73,-14.82
Itaquiraí|351|-23.47,-54.19
Māhān|522|30.06,57.29
Lucala|1294|-9.27,15.25
Taquarana|311|-9.64,-36.50
Kabanga|1369|-2.64,30.47
Liversedge|30|53.71,-1.69
Nova Granada|14|-20.53,-49.31
Teguise|739|29.06,-13.56
Fernley|477|39.61,-119.25
Methukummal|64|8.31,77.15
El Malah|1845|35.39,-1.09
eMuziwezinto|87|-30.31,30.66
Mayen|1080|50.33,7.22
Lomas del Sur|219|20.49,-103.42
Gannavaram|177|16.54,80.80
Afrânio|187|-8.52,-41.01
Amarpātan|148|24.31,80.98
Alice|131|27.75,-98.07
Lake Forest|113|42.26,-87.84
Battle Ground|399|45.78,-122.53
Custoias|2231|41.11,-7.32
Sojītra|45|22.54,72.72
Umburanas|111|-10.73,-41.33
Singur|65|22.81,88.23
Shusha|2614|39.76,46.75
Hechingen|497|48.35,8.96
Singarāyakonda|177|15.23,80.03
Goundam|1728|16.41,-3.67
Kinoni|1090|-0.70,30.49
Tuen Mun San Hui|587|22.40,113.98
Carlos Casares|514|-35.62,-61.37
Paranapanema|14|-23.39,-48.72
Bodegraven|364|52.08,4.75
Waina|72|33.21,105.05
Bönen|317|51.60,7.77
Şabat|2615|41.83,60.13
Dixon|79|38.45,-121.82
Halwan|171|25.35,55.42
Panagyurishte|2014|42.50,24.19
Horizontina|217|-27.63,-54.31
Telgte|317|51.98,7.78
Žabovřesky|706|49.21,16.57
Punnayūr|369|10.65,76.00
Wenceslau Braz|156|-23.87,-49.80
Schopfheim|497|47.65,7.82
Chipiona|444|36.74,-6.44
Konnūr|33|16.20,74.75
Phak Hai|2071|14.46,100.37
Sengés|156|-24.11,-49.46
Leek|30|53.10,-2.02
Weir|94|27.02,77.18
Narwar|148|25.64,77.91
Forest Park|584|33.62,-84.37
Riversdale|61|-34.09,21.26
Longmen|1|30.80,107.69
Sulzbach-Rosenberg|213|49.50,11.75
Ivdel’|216|60.69,60.42
Monor|1836|47.35,19.45
Igusa|243|35.97,139.47
Nishitawara|209|34.96,134.77
Vélez|518|6.01,-73.67
Shitan|1|30.07,106.50
Mamaroneck|31|40.95,-73.73
Chapada dos Guimarães|495|-15.46,-55.75
Kampung Minyak Beku|367|1.80,102.90
Olympic|1931|22.32,114.16
Mandelia|2616|11.73,15.24
Homewood|113|41.56,-87.67
Wazīrganj|102|28.21,79.06
Kampung Teluk Air Tawar|1065|5.48,100.38
Bear|1844|39.63,-75.66
Gnago|729|5.24,-5.80
Kakdwip|65|21.88,88.19
Canto do Buriti|363|-8.11,-42.94
Norrtälje|210|59.76,18.70
Chalatenango|2617|14.04,-88.94
Tamenglong|926|25.02,93.49
Pueblo Nuevo|578|23.38,-105.37
Magumeri|295|12.11,12.83
Jhol|17|25.96,68.89
Laqiyya|1057|31.32,34.86
Tajerouine|2038|35.89,8.55
Gōdo|708|35.42,136.60
Casarano|854|40.01,18.16
Puchheim|213|48.15,11.35
Melksham|30|51.37,-2.14
Chiroqchi|923|39.03,66.57
As Samū‘|1300|31.40,35.07
Senica|1932|48.68,17.37
Bayou Cane|760|29.62,-90.75
Cran-Gevrier|572|45.90,6.10
Gualán|1953|15.12,-89.36
Lora del Río|444|37.66,-5.53
Ahigbé Koffikro|1433|5.41,-3.38
Baddomalhi|11|31.99,74.66
Horsforth|30|53.84,-1.64
Rinkeby|210|59.39,17.93
Orange|131|30.09,-93.74
Jalochi|13|18.16,74.61
Chunghwa|90|38.86,125.80
Dumbéa|1661|-22.16,166.46
Alsip|113|41.67,-87.74
El Retén|594|10.61,-74.27
Carouge|1154|46.18,6.14
Lutz|322|28.15,-82.46
Lukulu|1562|-14.37,23.24
Maholi|102|27.66,80.47
Kaimur|148|24.05,80.61
Mahapleu|1025|7.22,-7.93
Novopokrovskaya|357|45.96,40.70
Acatlán de Osorio|180|18.20,-98.05
Baden|2563|47.47,8.31
Katav-Ivanovsk|272|54.75,58.20
Weil der Stadt|497|48.75,8.87
Sint-Andries|563|51.20,3.18
Discovery Bay|1538|22.30,114.02
Bilhaur|102|26.84,80.06
Kemi|1896|65.74,24.56
Velika Kladuša|437|45.18,15.81
Karabulak|1534|44.91,78.49
Presidente Médici|546|-11.18,-61.90
Sabaudia|130|41.30,13.03
Algés|579|38.70,-9.23
Green Haven|517|39.14,-76.55
Lexington|347|35.82,-80.25
Bhit Shah|17|25.81,68.49
Orlovskiy|290|46.87,42.05
Nové Mesto nad Váhom|1977|48.76,17.83
Nam Som|1437|17.77,102.19
Perdriel|1521|-33.07,-68.89
Bouca|2502|6.51,18.28
Wasquehal|1029|50.67,3.13
Roses|182|42.26,3.18
Mangalam|177|13.66,79.46
Manyinga|875|-13.42,24.34
Corner Brook|1565|48.95,-57.95
Cabildo|811|-32.43,-71.07
Raja Pur Khurd|18|28.64,77.03
Padua|562|5.13,-75.14
Khānāpur|33|15.64,74.51
Hässleholm|761|56.16,13.77
Bellwood|113|41.88,-87.88
M’Bahiakro|929|7.46,-4.34
Clydach|752|51.68,-3.90
Yelizavetinskaya|357|45.05,38.79
Pacaraima|686|4.43,-61.15
Sansheng|1|29.89,106.63
Hamina|1776|60.57,27.20
Tiruppālai|64|9.98,78.13
Clayton|347|35.65,-78.46
Central Falls|1195|41.89,-71.39
Rangiora|688|-43.30,172.58
Qandala|1164|11.47,49.87
Sironko|1563|1.23,34.25
Tielt|563|51.00,3.33
Marechal Thaumaturgo|687|-8.94,-72.79
Sun Valley|477|39.60,-119.78
Mâncio Lima|687|-7.61,-72.90
Berrahal|800|36.84,7.45
Ranau|593|5.95,116.66
Makabe|946|36.27,140.10
Mandelieu-la-Napoule|362|43.55,6.94
Sukumo|817|32.93,132.73
Dalaman|1664|36.77,28.80
Doukouya|927|6.43,-5.56
Nimāparha|267|20.06,86.00
Burhar|148|23.21,81.53
Deoli|13|20.65,78.48
Horizon City|131|31.69,-106.21
Devadanapatti|64|10.15,77.64
Sherwood|467|45.36,-122.84
Waterford|1357|41.34,-72.14
Hamīrpur|1250|31.68,76.53
Nikol’skoye|1689|59.70,30.78
Schwalmstadt|469|50.93,9.22
Orinda|79|37.88,-122.18
Papar|593|5.73,115.93
La Plata|768|2.39,-75.89
Rio Bananal|574|-19.27,-40.33
Laksar|571|29.76,78.04
Al ‘Aqīq|1697|20.65,41.42
Pinole|79|38.00,-122.30
Helin|1|30.58,107.68
Bremervörde|580|53.49,9.15
Budai|35|23.38,120.16
Vakkam|369|8.68,76.77
Spoleto|1503|42.74,12.74
Woodbridge|914|40.56,-74.28
Vibo Valentia|1221|38.68,16.10
Ezhome|369|12.03,75.28
Kajiya|209|35.07,134.92
Balykshi|893|47.07,51.87
Sun City Center|322|27.72,-82.35
Ammainaickanur|64|10.17,77.91
Rosedale|517|39.32,-76.52
Altamont|467|42.21,-121.74
Utinga|111|-12.08,-41.09
East Dereham|30|52.68,0.93
Grafton|51|-29.68,152.93
Taşova|1542|40.76,36.32
Nyimba|829|-14.56,30.81
Howard|534|44.54,-88.09
Niu Valley|780|21.28,-157.74
Kęty|385|49.88,19.22
Alamo|131|26.18,-98.12
Kos|2004|36.89,27.29
Ourolândia|111|-10.97,-41.08
Dizangué|239|3.77,9.98
El Dividive|1019|9.48,-70.73
Engaru|154|44.05,143.55
Kesinga|267|20.19,83.22
Wadowice|385|49.88,19.49
Pariquera-Açu|14|-24.71,-47.88
Manatí|271|10.45,-74.96
Kampong Kadok|528|6.00,102.25
Pisz|1267|53.63,21.81
Kuala Kedah|552|6.10,100.30
Novoanninskiy|321|50.53,42.67
Broadview Heights|346|41.31,-81.69
Upper Saint Clair|198|40.34,-80.08
Vendôme|1383|47.79,1.07
Strășeni|2618|47.14,28.61
Chhaprauli|102|29.21,77.17
Degema Hulk|142|4.76,6.75
Bückeburg|580|52.26,9.05
Louviers|1210|49.22,1.17
Haslett|475|42.75,-84.40
Sardulgarh|191|29.69,75.24
Akureyri|2619|65.68,-18.09
Herent|563|50.91,4.67
Baytokay|75|43.68,81.79
Khonj|260|27.89,53.43
Agidel’|293|55.91,53.93
Reinach|2620|47.50,7.59
Gauting|213|48.07,11.38
Kabūdarāhang|565|35.21,48.72
Newton|719|38.05,-97.35
Glassboro|914|39.70,-75.11
Burscheid|317|51.08,7.11
Santa Ana|1104|11.07,-63.92
Altus|446|34.64,-99.33
Bandar-e Kong|777|26.60,54.94
Rodas|1206|22.34,-80.56
Kalabahi|619|-8.22,124.55
Gombe|468|-8.12,14.29
Schifferstadt|1080|49.38,8.38
Jämsä|1354|61.86,25.19
Kuala Ketil|552|5.60,100.65
Hoopstad|539|-27.83,25.91
Maduraivayal|64|13.06,80.17
Sondrio|235|46.17,9.87
Blythe|79|33.61,-114.60
Laur|607|15.59,121.18
Lumphat|2621|13.49,106.98
Jiangluo|72|33.90,105.82
Ottobrunn bei München|213|48.06,11.66
Silverdale|399|47.64,-122.69
The Peak|335|22.26,114.16
Budadiri|1563|1.15,34.33
Schneverdingen|580|53.12,9.79
Popasna|716|48.63,38.37
Shchigry|650|51.88,36.91
Izalco|1962|13.74,-89.67
Covington|399|47.36,-122.12
Ipil|320|7.78,122.59
Matteson|113|41.50,-87.71
Beaconsfield|173|45.43,-73.87
Great Wyrley|30|52.66,-2.01
El Viso del Alcor|444|37.39,-5.72
Hirekerūr|33|14.46,75.40
Gomīshān|1016|37.07,54.08
Linguère|1549|15.40,-15.12
's-Gravenzande|364|52.00,4.17
Tumwater|399|47.01,-122.91
Manzanares|1252|39.00,-3.37
Giovinazzo|854|41.19,16.67
Nesterovskaya|1283|43.24,45.05
Joaquín V. González|573|-25.11,-64.13
Manshīyat al Qanāţir|71|30.18,31.11
Asagaya-minami|23|35.70,139.64
Laela|871|-8.57,32.05
Gujan-Mestras|963|44.64,-1.07
Yarm|30|54.50,-1.36
Old Jamestown|616|38.83,-90.29
Sabalpur|183|25.56,85.27
Aleg|2591|17.05,-13.91
Corinto|1468|12.48,-87.17
Kōttayam|369|11.83,75.55
Gallipoli|854|40.06,17.99
Tonggu|1|28.78,108.68
Shoreham-by-Sea|30|50.83,-0.27
Shehera|45|22.95,73.63
Weirton|2106|40.42,-80.59
Shaoyun|1|29.98,105.98
Mene de Mauroa|1010|10.68,-71.04
Kurovskoye|1027|55.58,38.92
Misilmeri|471|38.03,13.45
Jaicós|363|-7.36,-41.14
Mezőtúr|1839|47.00,20.63
Tomar|2091|39.60,-8.41
Chopinzinho|156|-25.86,-52.52
White Oak|346|39.21,-84.60
Sanary-sur-Mer|362|43.12,5.80
Koropí|457|37.90,23.87
Xochitepec|805|18.78,-99.23
Karlebo|285|55.92,12.41
Parchim|1170|53.43,11.85
Senlis|1029|49.21,2.59
Rybnoye|557|54.73,39.51
Burgersdorp|305|-31.00,26.33
Ogoudou|927|5.90,-5.16
Pinner|30|51.59,-0.38
Qiryat Tiv‘on|908|32.71,35.13
Kampung Cheng|520|2.26,102.22
Suriānwān|102|25.46,82.42
Zeerust|746|-25.54,26.08
Tutong|2622|4.80,114.65
Itaobim|110|-16.56,-41.50
Papanduva|456|-26.37,-50.14
Guaranésia|110|-21.30,-46.80
Capanema|156|-25.67,-53.81
Rijokri|18|28.51,77.12
Anna|306|51.49,40.42
Kadikkād|369|10.67,75.98
Tarumizu|511|31.48,130.70
Corquín|1918|14.57,-88.87
Biswanath Chariali|334|26.73,93.15
Siwāni|232|28.91,75.61
Uva|472|56.99,52.19
Metapán|1240|14.33,-89.45
Carlisle|198|40.20,-77.19
Aalten|1238|51.92,6.58
El Bauga|1556|18.26,33.91
Rhede|317|51.84,6.70
Acaponeta|813|22.49,-105.36
Mineola|31|40.75,-73.64
Alfeld|580|51.98,9.82
Arese|235|45.55,9.08
Pidhorodnye|329|48.57,35.10
Gaj|449|51.08,17.04
Baijia|1|30.02,107.33
Shelbyville|360|39.52,-85.78
Longjing|1|31.09,109.89
Wiset Chaichan|2623|14.60,100.34
Contenda|156|-25.68,-49.54
Abadia de Goiás|208|-16.76,-49.44
Tullahoma|441|35.36,-86.21
Qabāţīyah|1300|32.41,35.28
Pirané|1084|-25.73,-59.11
Lagawe|938|16.80,121.12
Ashkez̄ar|612|32.00,54.21
Ozark|616|37.02,-93.21
Benavente|876|42.00,-5.68
Khai Gala|426|33.85,73.83
Eeklo|563|51.19,3.56
Tha Ruea|2071|14.57,100.73
Albertville|572|45.67,6.39
Gröbenzell|213|48.20,11.37
Mandiana|1089|10.63,-8.69
Honnavar|33|14.28,74.44
Ashibetsu|154|43.51,142.19
Encruzilhada|111|-15.53,-40.91
Caiapônia|208|-16.96,-51.81
Nallıhan|84|40.19,31.35
Mossendjo|1499|-2.95,12.70
Limeil-Brévannes|141|48.74,2.49
Secaucus|914|40.79,-74.06
Jacksonville|113|39.73,-90.23
Fairwood|399|47.45,-122.16
Villa Ocampo|337|-28.49,-59.35
Sedeh Lanjān|204|32.38,51.32
Torūr|42|17.58,79.66
Jalladiampet|64|12.92,80.21
Madison|1357|41.28,-72.60
Mir Pur Turk|18|28.70,77.26
Bhitarwār|148|25.79,78.11
Mārupe|2624|56.91,24.05
Camp Springs|517|38.80,-76.91
San Rafael Oriente|1008|13.38,-88.35
Kallukuttam|64|8.19,77.29
Pulai|552|5.65,100.90
Villa Paula de Sarmiento|1438|-31.49,-68.54
Guápiles|1930|10.22,-83.78
Chautāpal|42|17.26,78.90
Marina di Massa|756|44.00,10.11
José Cardel|670|19.37,-96.37
Tshitereke|940|-22.88,30.49
Arang|315|21.20,81.97
Rioblanco|562|3.53,-75.65
Kyurdarmir|2625|40.34,48.16
Paillaco|1422|-40.07,-72.88
Jouy-le-Moutier|141|49.01,2.04
Bashanet|1876|-4.23,35.42
Prestatyn|752|53.34,-3.41
Barcelos|1187|41.53,-8.62
Brezina|1715|33.10,1.26
Jiaogong|72|33.57,104.65
Kihangara|296|-2.58,33.35
Ronkonkoma|31|40.82,-73.14
Sokółka|884|53.41,23.50
Sung Wong Toi|690|22.32,114.19
Menzel Abderhaman|1404|37.24,9.86
Saco|1883|43.50,-70.44
Maple Shade|914|39.95,-74.99
Eselsberg|497|48.41,9.95
Bronte|471|37.79,14.83
Puerto El Triunfo|2060|13.28,-88.55
Hawthorne|914|40.95,-74.15
Gangjia|1|30.22,107.50
Cosquín|143|-31.25,-64.47
Itatinga|14|-23.10,-48.62
Marmande|963|44.50,0.17
Fresno|131|29.54,-95.45
East Massapequa|31|40.67,-73.44
Jirkov|1681|50.50,13.45
Amherst Center|466|42.38,-72.52
Montrose|425|38.48,-107.88
Värnamo|1551|57.19,14.04
Peterhead|489|57.51,-1.78
Malanday|607|14.72,120.96
Dharmkot|191|30.95,75.23
General Belgrano|514|-35.77,-58.49
Kampar|410|4.30,101.15
Point Fortin|2626|10.17,-61.68
Kirandul|315|18.64,81.26
Gerlingen|497|48.80,9.06
Guaratinga|111|-16.58,-39.78
Cesário Lange|14|-23.23,-47.95
Kui Buri|1469|12.08,99.85
Kothakota|42|16.38,77.94
Katangi|148|23.44,79.80
Mtwango|1535|-9.02,34.80
Pułtusk|178|52.70,21.08
Āmlāgora|65|22.85,87.34
Vynnyky|325|49.82,24.14
El Goloso|89|40.55,-3.70
Marion Oaks|322|29.01,-82.18
Villabate|471|38.08,13.44
Brownwood|131|31.71,-98.99
Southbridge|466|42.08,-72.03
Monte Llano|1363|19.73,-70.60
Rémire-Montjoly|1944|4.92,-52.27
Samho-rodongjagu|536|39.95,127.87
Zeewolde|1243|52.33,5.54
Karthikappally|369|9.26,76.45
Mukamira|1256|-1.61,29.50
Nootdorp|364|52.05,4.40
Yatağan|1664|37.34,28.14
Deerfield|113|42.17,-87.84
Puçol|382|39.62,-0.30
Pyskowice|901|50.40,18.63
Royan|963|45.63,-1.03
Castaic|79|34.49,-118.62
Moaña|887|42.28,-8.74
Aizu-misato Machi|769|37.41,139.81
Oulmes|186|33.43,-6.00
Amargaḍhi̇̄|1138|29.30,80.58
Ghanzi|2627|-21.70,21.65
Laupheim|497|48.23,9.88
Heusenstamm|469|50.06,8.80
Arita|1048|33.18,129.90
Aoulouz|436|30.67,-8.18
Maurepas|141|48.76,1.93
Saratok|707|1.73,111.33
Conceição|383|-7.56,-38.51
Ennis|131|32.33,-96.63
Fanipol|1420|53.75,27.33
Ellensburg|399|47.00,-120.55
Anshing|13|20.04,77.32
São Tiago de Custoias|994|41.20,-8.63
Likisá|2628|-8.59,125.34
Columbia City|399|47.56,-122.28
Leposaviq|1580|43.10,20.80
Claremore|446|36.31,-95.62
Maatmeur|1658|35.75,10.69
Zubia|444|37.12,-3.58
Filiaşi|1045|44.55,23.52
Yahotyn|1130|50.28,31.76
Pruzhany|792|52.55,24.45
Morales|1616|15.47,-88.84
Yoichi|154|43.20,140.77
Kruisfontein|305|-34.00,24.73
Lauchhammer|1212|51.49,13.77
Parīchhatgarh|102|28.98,77.93
Waukee|1115|41.61,-93.89
Enugu-Ezike|336|6.98,7.46
Jasmine Estates|322|28.29,-82.69
Digne-les-Bains|362|44.09,6.23
Tiruvattār|64|8.33,77.27
Melville|31|40.79,-73.42
Barão de Grajaú|343|-6.76,-43.02
Žatec|1681|50.33,13.55
Kesariyā|183|26.35,84.87
Petworth|440|38.95,-77.02
Bhor|13|18.15,73.84
Jaguaripe|111|-13.11,-38.90
São Raimundo das Mangabeiras|343|-7.02,-45.48
Dorval|173|45.45,-73.75
Silla|382|39.36,-0.41
Kadachira|369|11.84,75.45
Gorgonzola|235|45.53,9.41
Middleton|534|43.10,-89.50
Abuko|1634|13.40,-16.66
Şemdinli|1782|37.31,44.57
Kulpahār|102|25.32,79.64
Gostynin|178|52.43,19.46
Mougins|362|43.60,7.00
Hook|30|51.37,-0.31
Bartow|322|27.90,-81.84
Punjai Puliyampatti|64|11.35,77.17
Khariar Road|267|20.90,82.51
Kunnimangalam|464|12.07,75.24
Iijima|970|36.09,136.36
Sylvania|346|41.72,-83.71
Nghèn|958|18.45,105.78
Baoxing|1|29.62,105.69
Pedroso|994|41.41,-8.75
Mengman|48|22.32,100.89
Rio Rico|188|31.47,-110.98
Sanxi|1|31.13,110.09
Parnamirim|187|-8.09,-39.58
Benthuizen|364|52.08,4.54
So Uk|666|22.34,114.16
Murray|490|36.61,-88.31
Den’enchōfu|23|35.60,139.67
Tatsuno|751|35.98,138.00
Riosucio|662|5.42,-75.70
Antonina|156|-25.43,-48.71
Arlington|399|48.20,-122.13
Challans|832|46.85,-1.88
North Druid Hills|584|33.82,-84.31
Vorgashor|1015|67.58,63.79
Matías Romero Avendaño|988|16.88,-95.04
Vilar de Andorinho|994|41.11,-8.59
Brookfield|113|41.82,-87.85
North Bay Shore|31|40.75,-73.26
Sélestat|930|48.26,7.45
Kharsia|315|21.99,83.10
Nahorkatiya|334|27.29,95.33
Sarayköy|858|37.92,28.93
Diyadin|1484|39.54,43.67
Dīzīcheh|204|32.39,51.51
Burlata|1129|42.83,-1.62
Torhout|563|51.07,3.10
Mont-Royal|173|45.52,-73.65
Alzenau in Unterfranken|213|50.09,9.06
Avon|1357|41.81,-72.83
Harmanli|1910|41.93,25.90
Milledgeville|584|33.08,-83.23
Garches|141|48.84,2.18
Matiari|17|25.60,68.45
Mulgund|33|15.28,75.52
Khilchipur|148|24.04,76.58
Beloeil|173|45.57,-73.21
Cesenatico|721|44.20,12.40
São João da Talha|579|38.82,-9.10
Stillwater|697|45.06,-92.81
Al Khawr|2629|25.68,51.51
Finsterwalde|1212|51.63,13.71
Židenice|706|49.20,16.65
Terra Santa|215|-2.10,-56.49
Ayacucho|514|-37.15,-58.49
Al Fuḩayş|1341|32.00,35.78
Āb Pakhsh|1278|29.36,51.07
Cabaceiras do Paraguaçu|111|-12.54,-39.19
Balboa|847|2.04,-77.22
Kansāpur|232|30.15,77.27
Japaratuba|455|-10.59,-36.94
Shimokizukuri|882|40.82,140.38
Cortland|31|42.60,-76.18
Lagoa Formosa|110|-18.78,-46.41
Cusano|235|45.55,9.18
Plunge|2361|55.91,21.84
Eyl|1991|7.98,49.82
Shirati|1218|-1.13,33.98
Si Mahosot|1394|13.89,101.41
Sabie|747|-25.10,30.78
Chavuma|875|-13.07,22.68
Suhe|72|34.06,105.22
Gavar|2608|40.35,45.12
Montanha|574|-18.13,-40.36
Fakfak|698|-2.92,132.30
Tal’menka|485|53.82,83.57
Beshkent|923|38.82,65.65
Augusta|1883|44.31,-69.78
Kampung Baru Ulu Melaka|552|6.35,99.79
Tonantins|135|-2.87,-67.80
Pietrasanta|756|43.96,10.23
Skhodnya|1027|55.95,37.30
Somandepalle|177|14.01,77.61
Pancas|574|-19.23,-40.85
Qiemo|75|38.13,85.53
Sriramnagar|177|18.28,83.53
Gummidipundi|64|13.41,80.11
Koāth|183|25.33,84.26
Martūru|369|10.17,76.43
Manismata|445|-2.47,111.03
Manga|110|-14.76,-43.93
Jiaping|1|28.99,106.35
Boiro|887|42.65,-8.88
Azeitão|1520|38.52,-9.01
Laukaa|1354|62.41,25.95
Manchar|13|19.00,73.94
Konstantinovsk|290|47.58,41.09
Korsimoro|1493|12.83,-1.07
Shāhpur|102|29.35,77.55
Bang Krathum|1933|16.58,100.30
Berea|346|41.37,-81.85
Capitol Riverfront|440|38.88,-77.00
Mārahra|102|27.74,78.57
Jessore Cantonment|214|23.18,89.18
Changloon|552|6.43,100.43
Twinsburg|346|41.31,-81.44
Wantagh|31|40.68,-73.51
Chilly-Mazarin|141|48.71,2.32
Bourg-la-Reine|141|48.78,2.32
Ilembula|1535|-8.90,34.58
Krasyliv|931|49.65,26.97
Jojutla|805|18.61,-99.18
Mundgod|33|14.97,75.04
Mo i Rana|2333|66.31,14.14
Sierpc|178|52.86,19.67
Chicholi|13|21.47,79.70
Bhati|18|28.43,77.23
Otegen Batyra|2195|43.42,77.02
Dongobesh|1876|-4.07,35.38
Langen|580|53.61,8.60
Équeurdreville-Hainneville|1210|49.65,-1.65
West Hempstead|31|40.70,-73.65
Oschersleben|1021|52.03,11.23
Sant'Antonio Abate|349|40.72,14.54
Mālvan|13|16.06,73.46
Mangnai Zhen|120|38.39,90.16
Guazacapán|2135|14.07,-90.42
Capoeiras|187|-8.73,-36.63
Humberstone|30|52.65,-1.09
Pahāsu|102|28.17,78.06
Ansonia|1357|41.35,-73.08
Troy|1110|31.81,-85.97
Jocotepec|219|20.29,-103.43
Kowloon Tong|690|22.33,114.18
Cournon-d'Auvergne|572|45.74,3.20
Maliuzui|1|29.69,106.94
Kimbe|2630|-5.55,150.14
Urrao|147|6.32,-76.13
Dashun|1|29.57,107.05
Lateri|148|24.06,77.41
Kampung Kupang|552|5.64,100.85
Valencia|1116|-0.95,-79.36
Varzelândia|110|-15.70,-44.03
Mayfield Heights|346|41.52,-81.46
Tādikombu|64|10.44,77.95
Yāfā|1783|32.69,35.28
Chhipa Barod|94|24.62,76.71
Nakhl-e Taqī|1278|27.50,52.59
Laurel|1332|31.69,-89.13
South Elmsall|30|53.60,-1.28
Cuautepec|981|20.04,-98.31
Lagoa da Canoa|311|-9.83,-36.74
Maithon|238|23.78,86.81
Dzüünharaa|2531|48.85,106.46
Matiri|904|-10.75,34.90
Chhiri|45|20.38,72.94
Syosset|31|40.83,-73.50
Juan de Acosta|271|10.83,-75.03
Trzebinia|385|50.16,19.47
Nunungan|419|7.82,123.97
Miyako|194|33.70,130.92
Porto Acre|687|-9.59,-67.53
Itapororoca|383|-6.83,-35.25
Rānīpur|102|25.25,79.06
Mallasamudram|64|11.49,78.03
Zhendong|1|31.19,108.40
Golders Green|30|51.58,-0.20
Ishikawa|769|37.15,140.45
Las Rosas|503|16.37,-92.37
Manturovo|925|58.33,44.76
Ascención de Guarayos|167|-15.89,-63.19
Kari|438|11.25,10.56
Alliston|103|44.15,-79.87
Slyudyanka|491|51.66,103.71
Brook Park|346|41.40,-81.80
Cocos|111|-14.18,-44.53
Borna|530|51.12,12.50
Ystad|761|55.43,13.82
Dingolfing|213|48.64,12.49
Komárom|1895|47.74,18.12
Union Hill-Novelty Hill|399|47.68,-122.03
Malacky|677|48.44,17.02
Siu Sai Wan Estate|2303|22.26,114.25
Aalter|563|51.09,3.45
Pastos Bons|343|-6.60,-44.08
Thorold|103|43.12,-79.20
Gadhra|238|22.75,86.25
Tuohula|75|37.24,79.69
Mirfield|30|53.67,-1.70
Horizon Hills|367|1.46,103.65
Moyo|1237|3.66,31.72
Butemba|185|1.16,31.61
Erlanger|490|39.02,-84.60
Solsumba|45|20.16,72.79
Park View|440|38.93,-77.02
San José de Colinas|2120|15.04,-88.30
South Burlington|2194|44.47,-73.17
Fredonia|147|5.93,-75.67
São Gabriel|111|-11.23,-41.88
Tamazula de Gordiano|219|19.68,-103.25
Bailén|444|38.10,-3.78
Staroshcherbinovskaya|357|46.63,38.66
Jwaneng|2631|-24.60,24.73
Hellerup|285|55.73,12.57
Chāndūr Bāzār|13|21.24,77.75
El Paraíso|1046|13.87,-86.55
Sompeta|177|18.94,84.58
Emsworth|30|50.85,-0.94
Chanod|45|20.35,72.93
Banūr|191|30.55,76.72
Fossano|372|44.55,7.72
Niquero|1189|20.05,-77.58
Sai Wan Ho|2303|22.28,114.22
Gürgentepe|1055|40.79,37.60
Shushenskoye|299|53.32,91.94
Gioia Tauro|1221|38.43,15.90
Quispamsis|1709|45.42,-65.95
Zaprešić|2393|45.86,15.81
Takenotsuka|23|35.79,139.80
Montignies-sur-Sambre|1160|50.40,4.48
Presidente Olegário|110|-18.42,-46.42
Serrita|187|-7.93,-39.30
Casa de Oro-Mount Helix|79|32.76,-116.97
Villa Rica|847|2.51,-76.85
Embi|592|48.83,58.15
Paranda|13|18.26,75.46
Sunchales|337|-30.94,-61.56
Epitaciolândia|687|-11.03,-68.74
Shādīpur Julāna|232|29.12,76.41
Relau|1065|5.33,100.28
Langley Park|517|38.99,-76.98
Maqanshy|889|46.78,82.02
Magole|623|-6.38,37.37
Sumag|620|10.60,122.92
Brigham City|1107|41.51,-112.02
Kaqun|75|37.98,76.87
Lahnstein|1080|50.30,7.62
Aberystwyth|752|52.42,-4.08
Rakkiyapālaiyam|64|11.11,76.94
So Uk Estate|666|22.34,114.16
Latri Sabiji|1634|13.41,-16.68
Torgau|530|51.56,13.00
Vyselki|357|45.58,39.66
Kammivapettai|64|11.75,79.75
Marechal Floriano|574|-20.41,-40.68
Oswestry|30|52.86,-3.05
Altônia|156|-23.87,-53.90
Amod|45|21.99,72.87
Thomasville|584|30.84,-83.98
Cruz Machado|156|-26.02,-51.35
Groesbeek|1238|51.78,5.94
Rangāpāra|334|26.84,92.67
Nanauta|102|29.71,77.42
Enkhuizen|418|52.70,5.29
Raybag|33|16.49,74.77
Chaville|141|48.81,2.19
Dillingen an der Donau|213|48.58,10.50
Fairmont|2106|39.49,-80.14
Shekou|4|22.49,113.92
Fairhope|1110|30.52,-87.90
Calella|182|41.61,2.65
Dongjia|1|30.22,107.71
Compostela|333|10.46,124.01
Huby|449|51.09,17.04
Idhnā|1300|31.56,34.97
Bad Münder am Deister|580|52.20,9.46
Kundgol|33|15.26,75.25
Neuilly-Plaisance|141|48.86,2.51
Murbād|13|19.25,73.39
Warah|17|27.45,67.80
Bonneuil-sur-Marne|141|48.77,2.48
Tiruvankod|64|8.25,77.30
Lonand|13|18.04,74.19
Pedra Preta|495|-16.62,-54.47
Una|1250|31.46,76.27
Mission Hill|466|42.33,-71.11
Fukura|209|34.26,134.72
San Marcelino|607|14.97,120.16
Chuhar Jamali|17|24.39,67.99
Picuí|383|-6.51,-36.35
Tak Long Estate|690|22.33,114.20
Greater Upper Marlboro|517|38.83,-76.75
Frederickson|399|47.10,-122.36
Sarstedt|580|52.23,9.85
Guadix|444|37.30,-3.14
Mátészalka|1526|47.96,22.32
São Benedito do Rio Preto|343|-3.33,-43.53
Sinda|829|-14.21,31.76
Lerdo de Tejada|670|18.63,-95.52
Belém de São Francisco|187|-8.75,-38.97
Lobakuya|729|5.09,-6.34
Mohács|1366|45.99,18.69
Pocinhos|383|-7.08,-36.06
Schwalbach|1217|49.30,6.82
Phan Thong|1098|13.47,101.09
Keng Hau|596|22.37,114.17
Aroeiras|383|-7.55,-35.71
Frontera Comalapa|503|15.66,-92.14
Choghādak|1278|28.99,51.04
Varnāmkhvāst|204|32.36,51.38
Cariús|122|-6.54,-39.50
Villanueva|1201|10.61,-72.98
Utazu|689|34.30,133.82
Zastron|539|-30.30,27.08
Bur Dubai|80|25.26,55.30
Bad Dürkheim|1080|49.46,8.17
Kungsbacka|1847|57.49,12.08
Pālda|148|22.68,75.89
Horwich|30|53.60,-2.55
Lezhë|2632|41.78,19.64
Pijnacker|364|52.02,4.43
Iselin|914|40.58,-74.32
Samraong|1994|14.18,103.52
Suwanee|584|34.05,-84.07
Whitehall|346|39.97,-82.89
Lancing|30|50.83,-0.32
Varto|1742|39.17,41.45
Rutherford|914|40.83,-74.11
Islip|31|40.73,-73.21
Andéranboukan|2633|15.43,3.02
Haldaur|102|29.29,78.28
Arcelia|462|18.32,-100.28
Kalininsk|374|51.50,44.48
Radeberg|530|51.11,13.91
Cantá|686|2.61,-60.60
Srirāmpur|65|22.95,88.02
Montevarchi|756|43.53,11.57
Monselice|978|45.24,11.75
Sorgues|362|44.01,4.87
Morales|344|8.28,-73.87
Wieliczka|385|49.99,20.06
Peshtera|2014|42.03,24.30
Forest Park|346|39.29,-84.50
Asni|323|31.25,-7.98
Neiba|2634|18.49,-71.42
Un Chau Estate|666|22.34,114.16
Westminster|517|39.58,-77.00
Weiwu'eryuqiwen|75|43.76,81.86
Édessa|850|40.80,22.05
Sinmak|859|38.42,126.23
Międzyrzecz|1519|52.44,15.58
Vence|362|43.72,7.11
San Mariano|165|7.50,126.00
Lam Tin|2029|22.31,114.24
New Glasgow|622|45.58,-62.65
Valabhīpur|45|21.89,71.88
Casavatore|349|40.90,14.28
Kardhān|232|30.32,76.87
Glugor|1065|5.37,100.31
Neftçala|2635|39.38,49.25
Kalāyat|232|29.68,76.26
Tongle|1|29.46,107.20
Bacuri|343|-1.73,-45.14
Frankfort|113|41.50,-87.85
Xico|670|19.42,-97.01
Niles|346|41.18,-80.77
Balaklava|549|44.51,33.60
Bronnitsy|1027|55.42,38.26
Calafat|1045|43.99,22.93
Juan Aldama|211|28.84,-105.91
Kurumathur|369|12.04,75.41
Kim|45|21.40,72.93
Cuiyun|1|29.69,106.59
Stroitel|794|50.79,36.48
Mamsapuram|64|9.50,77.59
Beroroha|1233|-21.67,45.17
Merlimau|520|2.14,102.43
Las Varillas|143|-31.87,-62.72
Oshima|626|36.99,136.77
Ribeirão Branco|14|-24.22,-48.77
Mangattidam|369|11.84,75.54
Huanta|1395|-12.93,-74.25
Sanharó|187|-8.36,-36.57
Ārt Khwājah|1915|37.09,69.48
Vellmar|469|51.36,9.48
Silvāni|148|23.30,78.44
Ballincollig|1076|51.88,-8.58
Seara|456|-27.15,-52.31
Marshfield|534|44.67,-90.17
Le Plessis-Trévise|141|48.81,2.57
Vanino|494|49.10,140.25
Carlos Chagas|110|-17.70,-40.77
Tillsonburg|103|42.86,-80.73
Myenigon|68|16.81,96.14
Rokugō|863|39.42,140.55
Eastwood|30|53.00,-1.30
Lorton|644|38.70,-77.23
Guará|14|-20.43,-47.82
Tyāgadurgam|64|11.74,79.08
Seputeh|223|3.12,101.68
Hrubieszów|809|50.81,23.89
Néa Erythraía|457|38.09,23.82
Dourbali|2616|11.81,15.87
Mairi|111|-11.71,-40.15
Whakatane|1296|-37.96,176.99
Talitsa|216|57.01,63.73
Freudenberg|317|50.90,7.87
Agryz|261|56.52,52.99
Saylac|507|11.35,43.47
Rwiimi|1090|0.38,30.23
Toshloq|880|40.48,71.77
Khārupatia|334|26.52,92.15
Bredasdorp|61|-34.53,20.04
Apengjiang|1|29.15,108.74
Befandriana|2219|-15.26,48.54
Khon Buri|1467|14.53,102.25
Bar-le-Duc|930|48.77,5.16
Nangwa|1876|-4.47,35.45
Sachsenheim|497|48.96,9.06
Galich|925|58.38,42.35
Morristown|914|40.80,-74.48
Lom|2131|43.83,23.24
Eslöv|761|55.84,13.30
La Paragua|328|6.83,-63.33
Bormujos|444|37.37,-6.07
Seynod|572|45.89,6.09
Hinche|2636|19.14,-72.01
Palappallam|64|8.21,77.25
Szamotuły|559|52.61,16.58
Rivière-du-Loup|173|47.83,-69.54
Haji Shah|11|33.88,72.33
Mugina|1703|-2.11,29.94
Tutume|2008|-20.49,27.03
Kokyar|75|36.82,81.63
Csongrád|1298|46.71,20.14
Peacehaven|30|50.79,-0.01
Łask|478|51.59,19.13
Pālaiyampatti|64|9.54,78.10
Lei Tung Estate|1315|22.24,114.16
Rodeo del Medio|1521|-32.99,-68.69
Yinping|1|30.54,107.58
Palencia|324|14.67,-90.36
Pitt Meadows|459|49.22,-122.69
Santa Iria da Azóia|579|38.84,-9.10
Marquard|539|-28.66,27.43
İncirliova|1289|37.85,27.72
Gautier|1332|30.39,-88.61
Serasa|1912|5.02,115.06
Kaset Wisai|2241|15.66,103.58
Bourbonnais|113|41.15,-87.89
Goodings Grove|113|41.63,-87.93
Oyama|396|35.36,139.00
Tarko-Sale|1569|64.92,77.77
Nadim Tiruvuru|177|17.11,80.61
Schramberg|497|48.22,8.39
Catamayo|932|-3.99,-79.36
West Molesey|30|51.40,-0.38
East Molesey|30|51.40,-0.35
Ischia|349|40.74,13.95
Longchang|67|26.67,107.92
Jadugora|238|22.65,86.36
Mitry-Mory|141|48.98,2.62
Pizarro|1448|4.95,-77.36
Carvin|1029|50.49,2.96
Durgāpur|13|20.01,79.30
Bhoom|13|18.46,75.66
Bhadaur|191|30.48,75.33
Limay|141|49.00,1.74
Kristinehamn|1945|59.31,14.11
Palmi|1221|38.36,15.85
Turinsk|216|58.05,63.70
Morros|343|-2.86,-44.04
Aue|530|50.59,12.71
Driebergen-Rijsenburg|743|52.05,5.28
Zākīyah|1558|33.33,36.16
Matipó|110|-20.28,-42.34
Chandili|267|19.25,83.41
Half Way Tree|2637|18.01,-76.80
Ciyun|1|29.08,106.21
Mennzel Bou Zelfa|1585|36.68,10.58
Douar Tindja|1404|37.17,9.75
Valday|1081|57.98,33.25
Barysh|487|53.65,47.13
Macomb|113|40.46,-90.67
Garuva|456|-26.03,-48.85
Phalauda|102|29.19,77.83
Una|111|-15.29,-39.08
Konz|1080|49.70,6.58
Starodub|671|52.59,32.76
Chigiri|1071|50.34,127.51
Morro da Fumaça|456|-28.65,-49.21
Hudiyuzi|75|43.93,81.41
Lachi|62|33.38,71.34
La Flèche|832|47.70,-0.08
Torquay|53|-38.33,144.33
Bānk|148|22.70,75.80
San Diego|601|10.33,-73.18
Ebilassokro|1433|6.38,-3.35
Castiglione delle Stiviere|235|45.39,10.49
Reni|350|45.45,28.28
Nuofu|48|22.22,99.70
Harpālpur|148|25.29,79.33
Galappo|1876|-4.27,35.85
Daimiel|1252|39.07,-3.61
Pueblo Nuevo|1010|11.95,-69.92
Hoogstraten|563|51.40,4.76
Point Pleasant|914|40.08,-74.07
San Mauro Torinese|372|45.10,7.77
Naarden|418|52.30,5.16
El Pao|1502|9.64,-68.13
San Bartolomé|739|29.00,-13.61
El Reno|446|35.53,-97.96
Kelaat Mgouna|1615|31.25,-6.13
Ban Bang Bamru|58|13.78,100.48
Cafarnaum|111|-11.69,-41.47
Qaţanā|1558|33.44,36.08
Balta|350|47.94,29.62
Taftan|201|28.95,61.59
Chowchilla|79|37.12,-120.26
Mead Valley|79|33.83,-117.30
Santa Rosa Jáuregui|196|20.74,-100.45
Winschoten|1017|53.14,7.03
Khao Yoi|2097|13.24,99.82
Puerto Natales|1528|-51.73,-72.51
Marktoberdorf|213|47.78,10.62
Anicuns|208|-16.46,-49.96
Goroka|2638|-6.08,145.39
Cernavodă|849|44.34,28.03
Qianhu|72|34.80,105.58
Plaisance-du-Touch|582|43.57,1.30
Hyattsville|517|38.96,-76.95
Jorat|672|40.57,49.71
Isle of Lewis|489|58.22,-6.39
Buikwe|185|0.34,33.01
Hoang Cau|34|21.02,105.83
Shumikha|861|55.23,63.29
Rawmarsh|30|53.46,-1.34
Driekoppies|747|-25.70,31.56
Meise|563|50.94,4.33
Potirendaba|14|-21.04,-49.38
Janūb as Surrah|1706|29.27,47.98
Rāmpura|148|24.47,75.44
Jogipet|42|17.84,78.07
Cayey|2639|18.11,-66.17
FELDA Chini|548|3.37,102.94
Happy Valley|467|45.45,-122.53
Kalynivka|807|49.46,28.52
Quaregnon|1160|50.44,3.87
Illingen|1217|49.37,7.05
Karasuyama|577|36.65,140.15
Szczepin|449|51.12,17.01
Schkeuditz|530|51.40,12.22
Colina|14|-20.71,-48.54
Colomoncagua|2559|13.95,-88.28
Trudovoye|502|43.30,132.08
La Chapelle-sur-Erdre|832|47.30,-1.55
Alang|45|21.40,72.18
Badīyah|2472|22.45,58.80
Kherāmeh|260|29.50,53.31
Kalabo|1562|-14.99,22.68
Kolkhozobod|1112|37.59,68.66
Barkā Kānā|238|23.62,85.47
Mirangaba|111|-10.95,-40.58
Volochysk|931|49.54,26.21
Qaşr-e Shīrīn|493|34.52,45.58
Lālī|378|32.33,49.09
Malgrat de Mar|182|41.65,2.74
Haibara-akanedai|755|34.53,135.95
Hemmingen|580|52.31,9.72
Avion|1029|50.41,2.83
Bedlington|30|55.13,-1.59
Ūttangarai|64|12.27,78.54
Deshnoke|94|27.80,73.34
Mölln|995|53.62,10.69
Mukandgarh|94|27.95,75.22
Onalaska|534|43.88,-91.24
Alcântara|343|-2.40,-44.42
Sāvli|45|22.56,73.22
Hostomel|1130|50.57,30.27
Tondi|64|9.74,79.02
Wadgassen|1217|49.27,6.78
Taft|612|31.74,54.20
Sant Quirze del Vallès|182|41.53,2.08
Comodoro|495|-13.66,-59.79
Round Lake|113|42.35,-88.09
Kannapuram|369|11.98,75.30
Oskū|230|37.92,46.12
Itá|1060|-25.50,-57.37
Thoen|1319|17.61,99.22
Stafford|131|29.62,-95.56
Cafelândia|156|-24.62,-53.32
Pilar|143|-31.68,-63.88
Pottanūr|64|11.11,77.99
Padampur|94|29.71,73.63
Uckfield|30|50.97,0.10
Ovar|1756|40.86,-8.63
Cubal do Lumbo|541|-12.31,14.13
Quezon|607|15.55,120.81
Yorkville|113|41.64,-88.45
Pastavy|765|55.12,26.83
Águas Formosas|110|-17.08,-40.94
Gubbi|33|13.31,76.94
Winchester|490|37.99,-84.18
North Ogden|1107|41.31,-111.96
Babor|998|36.49,5.54
Narlıca|714|36.24,36.21
Davutlar|1289|37.73,27.29
Unchahra|148|24.38,80.78
Bensenville|113|41.96,-87.94
Orzesze|901|50.16,18.78
Baroda|148|25.50,76.65
Astrea|601|9.50,-73.98
Khali Kachigam|1629|20.38,72.87
Nāmrup|334|27.19,95.32
Kyakhta|763|50.35,106.45
Katerero|1369|-1.40,31.73
Neral|13|19.02,73.32
Erémankono|927|5.93,-5.02
Sirgittī|315|22.05,82.15
Nyakabindi|972|-2.63,33.98
Mandapam|64|9.28,79.12
Along|1961|28.17,94.80
Annonay|572|45.24,4.67
Traunstein|213|47.87,12.64
Larne|788|54.85,-5.82
Noto|471|36.89,15.07
Turar Ryskulov|1063|42.53,70.35
Hillegom|364|52.29,4.58
Forney|131|32.75,-96.47
Darazo|438|11.00,10.41
Beni Amrane|1999|36.67,3.59
Sulejówek|178|52.25,21.27
Kamogatachō-kamogata|427|34.54,133.59
Nezlobnaya|664|44.12,43.40
Monsey|31|41.11,-74.07
Governador Edison Lobão|343|-5.75,-47.36
Santa Elena|1007|-30.94,-59.79
Saint Andrews|489|56.34,-2.80
Kitagata|708|35.43,136.68
Méchouar-Kasba|323|31.60,-7.99
El Alia|1404|37.17,10.03
Fern Creek|490|38.16,-85.59
Guisa|1189|20.26,-76.54
Al Ḩammām|1242|30.85,29.39
San José de los Olvera|196|20.55,-100.42
Kotā|315|22.30,82.02
Santa Cruz del Norte|1863|23.15,-81.92
Wushipai|4|22.52,113.91
Formoso do Araguaia|864|-11.80,-49.53
Aburi|1339|5.85,-0.17
Malakhovka|1027|55.65,38.02
Non Sung|1467|15.18,102.26
Shenandoah|760|30.40,-91.00
Quitandinha|156|-25.87,-49.50
Honjō|710|31.98,131.33
Złotów|559|53.36,17.04
Buhuşi|1412|46.72,26.70
Kaitang|67|26.72,108.13
Myyrmäki|460|60.27,24.85
General Mamerto Natividad|607|15.60,121.05
Kinel’-Cherkassy|283|53.47,51.49
Inhapi|311|-9.22,-37.75
Szigethalom|1836|47.32,19.00
El Dorado|1148|33.21,-92.67
Reriutaba|122|-4.14,-40.58
Ban Tak|2170|17.04,99.08
Minakami|749|36.69,138.99
Casamassima|854|40.96,16.92
Trenton|475|42.14,-83.18
Curacaví|60|-33.40,-71.13
Santa Rosa|344|10.44,-75.37
Gálvez|337|-32.03,-61.22
Löbau|530|51.10,14.67
Jussara|208|-15.87,-50.87
Moram|13|17.79,76.47
Tsukawaki|614|33.28,131.16
Gazipaşa|240|36.27,32.32
Ashtabula|346|41.87,-80.79
Pirapora do Bom Jesus|14|-23.40,-47.00
Avtury|883|43.16,46.00
Cluain Meala|1076|52.35,-7.70
Kādīpur|18|28.77,77.16
Baependi|110|-21.96,-44.89
Natchitoches|760|31.76,-93.09
Donauwörth|213|48.72,10.78
Mitake|708|35.42,137.13
Olten|2640|47.35,7.90
Rufino|337|-34.26,-62.71
Chhoti Sādri|94|24.38,74.70
Vāzhakulam|369|10.09,76.42
Solonópole|122|-5.73,-39.01
Clydesdale|305|-30.30,29.94
Braniewo|1267|54.38,19.82
Vila Franca de Xira|579|38.96,-8.99
Köping|1457|59.51,15.99
Borikhan|2553|18.56,103.73
Cudahy|534|42.96,-87.86
Montecristi|836|-1.05,-80.66
Fort Gloster|65|22.50,88.18
Seppa|1961|27.36,93.04
Betroka|1841|-23.27,46.08
Saladas|793|-28.26,-58.62
Majhiāon Kalān|238|24.32,83.82
Thākurganj|183|26.43,88.13
Alblasserdam|364|51.87,4.66
Cotoca|167|-17.82,-63.05
Barus|119|2.01,98.40
Dover|914|40.88,-74.56
Weißenburg in Bayern|213|49.03,10.97
Ottawa|113|41.35,-88.84
Naldurg|13|17.82,76.28
Batalha|311|-9.68,-37.12
Thāsra|45|22.80,73.21
Niapidou|729|5.35,-6.06
Lingquan|85|49.41,117.68
Shafter|79|35.50,-119.27
Amaraji|187|-8.38,-35.45
Bada Malhera|148|24.56,79.31
Fujioka|577|36.25,139.65
Konstantynów Łódzki|478|51.75,19.33
Tlaquiltenango|805|18.63,-99.16
Say|2218|13.10,2.37
Kākori|102|26.87,80.79
Ronchin|1029|50.60,3.09
Mansfield Woodhouse|30|53.16,-1.19
Kanaishima|81|35.34,139.12
Shaoyu|72|34.06,105.37
Guchang|1|29.49,105.59
Cheranmahadevi|64|8.68,77.57
Alangāyam|64|12.62,78.75
Peraía|850|40.50,22.93
Emali|2579|-2.08,37.47
Dabakala|381|8.36,-4.43
Bangor|752|53.23,-4.13
Mouyondzi|1601|-3.99,13.93
Al Qiţena|797|14.86,32.37
Mauguio|582|43.62,4.01
Bonnyrigg|489|55.87,-3.11
Drunen|1038|51.69,5.13
Apatin|1108|45.67,18.98
Midlothian|644|37.51,-77.65
Ibipeba|111|-11.64,-42.01
Danzi|1|30.86,108.01
Rāmjībanpur|65|22.83,87.61
Aguaytía|831|-9.04,-75.51
Mount Isa|105|-20.73,139.50
Dārchulā|1138|29.83,80.55
Jiuchao|67|26.09,108.77
Wenquan|72|34.65,105.05
Santa Brígida|739|28.03,-15.50
Laudio / Llodio|790|43.14,-2.96
Chennevières-sur-Marne|141|48.80,2.54
Riachão do Dantas|455|-11.07,-37.73
Maasin|977|10.13,124.84
Ardon|865|43.18,44.29
Amesbury|466|42.86,-70.93
Parque Industrial Ciudad Mitras|288|25.79,-100.45
Franklin Park|113|41.94,-87.87
Meadowbrook|644|37.45,-77.47
Esperantinópolis|343|-4.88,-44.88
Taió|456|-27.12,-50.00
Codru|482|46.98,28.82
McAlester|446|34.93,-95.77
Quankou|120|37.35,101.74
Hutagalli|33|12.34,76.59
Port Colborne|103|42.90,-79.23
Mori|396|34.83,137.93
Punta Gorda Isles|322|26.92,-82.08
Nehbandān|1173|31.54,60.04
Martigny-Ville|2319|46.10,7.07
Howli|334|26.42,90.98
Alpinópolis|110|-20.86,-46.39
Hadleigh|30|51.55,0.61
Priozërsk|1689|61.04,30.14
Kotel’niki|1027|55.65,37.86
Kisinga|1090|0.08,29.87
Do’stlik Shahri|1230|40.53,68.03
Daboh|148|26.00,78.88
Talod|45|23.35,72.95
Beloozyorskiy|1027|55.46,38.44
Crespo|1007|-32.03,-60.31
Taku|1048|33.28,130.11
Firmat|337|-33.46,-61.48
Lilienthal|580|53.14,8.90
Tromsdalen|2202|69.65,19.02
Sapucaia|43|-22.00,-42.91
Dianshui|1|29.28,108.09
Palestine|131|31.76,-95.63
Oskarshamn|2251|57.26,16.45
Ouardenine|1658|35.71,10.67
Sherrelwood|425|39.84,-105.00
Autun|1305|46.95,4.30
Sagua de Tánamo|838|20.58,-75.24
Saint-Avold|930|49.10,6.70
Yongping|72|34.29,105.27
Yono|107|34.92,135.50
Pélézi|682|7.28,-6.81
Ribat Al Khayr|279|33.82,-4.41
Palugal|64|8.35,77.19
Creve Coeur|616|38.66,-90.42
Los Vilos|1295|-31.91,-71.50
Krapkowice|1458|50.48,17.97
Paraibano|343|-6.43,-43.98
Umm as Summāq|251|31.89,35.85
Milpa Alta|15|19.19,-99.02
Ballenger Creek|517|39.37,-77.44
Cinco Ranch|131|29.74,-95.76
Tourlaville|1210|49.64,-1.57
Crimmitschau|530|50.82,12.39
Oytograk|75|36.83,81.93
Felanitx|658|39.47,3.15
Buerarema|111|-14.96,-39.30
Pfullingen|497|48.46,9.23
Shimoigusa|23|35.72,139.62
Łańcut|1169|50.07,22.23
Kinross|747|-26.42,29.09
Helena|1110|33.30,-86.84
Burghausen|213|48.17,12.83
Rikuzen-Takata|892|39.02,141.65
Maraã|135|-1.85,-65.57
Marlow|30|51.57,-0.77
Palmer|466|42.16,-72.33
Erong|1|28.57,109.29
Inam Maniyachi|64|9.17,77.85
Ghogardīha|183|26.28,86.47
San Martín de la Vega|89|40.21,-3.57
Fond Parisien|264|18.51,-71.98
Neufahrn bei Freising|213|48.32,11.66
Kriel|747|-26.25,29.26
Belle Glade|322|26.68,-80.67
Saint-Omer|1029|50.75,2.26
Rhoon|364|51.86,4.42
Zwijndrecht|563|51.22,4.33
Kronach|213|50.24,11.33
Makakilo|780|21.35,-158.09
Mitras Poniente|288|25.78,-100.43
Águas de Lindóia|14|-22.48,-46.63
Franconia|644|38.78,-77.15
Vengikkal|64|12.26,79.07
Xapuri|687|-10.65,-68.50
Kalocsa|1570|46.53,18.97
Nidda|469|50.41,9.01
Alzey|1080|49.75,8.12
Santiago Ixcuintla|813|21.81,-105.21
Sokołów Podlaski|178|52.41,22.25
Al Ḩazm|2641|16.16,44.78
Százhalombatta|1836|47.33,18.94
Carrigaline|1076|51.81,-8.40
Goudomp|2371|12.58,-15.87
Gandiaye|881|14.24,-16.27
Udaipura|148|23.07,78.51
Lunas|552|5.43,100.53
Hong’an|1|28.50,109.27
Morlanwelz-Mariemont|1160|50.46,4.25
Fulwood|30|53.35,-1.55
Tulum|359|20.21,-87.46
Eastlake|346|41.65,-81.45
Siquirres|1930|10.10,-83.51
Argentan|1210|48.74,-0.02
Wewak|2642|-3.55,143.63
Thala|1725|35.57,8.67
Manchester|616|38.60,-90.51
Nookat|835|40.27,72.62
Cameron Park|79|38.67,-120.99
Júlio de Castilhos|217|-29.23,-53.68
Buchen in Odenwald|497|49.52,9.32
Villa del Prado 2da Sección|160|32.42,-116.97
Galaat el Andeless|1306|37.06,10.12
Abano Terme|978|45.36,11.79
Behat|102|30.17,77.61
Kharabali|560|47.41,47.25
Lelydorp|2643|5.70,-55.23
Baixa Grande|111|-11.96,-40.17
Kurakhove|354|47.98,37.28
Studeničani|2644|41.92,21.53
Steubenville|346|40.37,-80.63
Vinica|2645|41.88,22.51
Farias Brito|122|-6.93,-39.57
Nazaré Paulista|14|-23.18,-46.40
Altepexi|180|18.37,-97.30
Springboro|346|39.55,-84.23
Trikarpūr North|369|12.15,75.17
Khetri|94|28.00,75.79
Afipskiy|357|44.90,38.84
Wallingford Center|1357|41.45,-72.82
Chivolo|594|10.03,-74.62
Palanga|1258|55.92,21.07
Chapel Allerton|30|53.83,-1.54
São Francisco de Assis|217|-29.55,-55.13
Pomáz|1836|47.64,19.03
Marktredwitz|213|50.00,12.09
Archena|621|38.12,-1.30
Rio Maria|215|-7.31,-50.05
Katoke|1090|0.76,30.68
San Po Kong|675|22.34,114.20
Givors|572|45.59,4.77
Tavernes de la Valldigna|382|39.07,-0.27
Kheri Nāngal|232|29.35,76.98
Abū Ţisht|630|26.12,32.10
Pasthal|13|19.82,72.73
Ischia Porto|349|40.74,13.95
Ōgushi|243|36.02,139.47
Wettingen|2563|47.47,8.33
Kariapatti|64|9.68,78.10
Sestu|1352|39.30,9.09
Cento|721|44.73,11.29
Kisvárda|1526|48.22,22.08
Baruun-Urt|2646|46.68,113.28
Lanham-Seabrook|517|38.97,-76.85
Allschwil|2620|47.55,7.54
Tiquisate|1318|14.28,-91.36
Kierspe|317|51.13,7.59
Villa Yapacaní|167|-17.40,-63.83
Sarvestān|260|29.27,53.22
‘Anbarābād|522|28.48,57.85
Eersel|1038|51.36,5.32
Krasnovishersk|326|60.41,57.08
Clark-Fulton|346|41.46,-81.71
Tezu|1961|27.91,96.13
Gairtganj|148|23.41,78.22
Großenhain|530|51.29,13.53
Pushkino|2647|39.46,48.55
Agouraï|279|33.63,-5.58
Montagu|61|-33.79,20.12
San Benito Abad|924|8.93,-75.03
Bergeijk|1038|51.32,5.36
Farmington|616|37.78,-90.42
Rubino|1405|6.07,-4.31
Mignouré|682|7.49,-6.79
Al Mahbūlah|480|29.14,48.13
Jalālī|102|27.87,78.25
Pampa|131|35.54,-100.96
Zacoalco de Torres|219|20.23,-103.57
Gaolou|72|34.76,104.68
Szarvas|1959|46.87,20.55
Jand|11|33.43,72.02
Tarifa|444|36.01,-5.61
Barreiro do Jaíba|110|-15.62,-43.59
Sel’tso|671|53.37,34.10
Pozzallo|471|36.73,14.85
Gaurela|315|22.75,81.90
Somerset|466|41.77,-71.13
Florida Ridge|322|27.58,-80.39
‘Abasān al Kabīrah|700|31.32,34.34
Sulaco|1486|14.92,-87.27
Five Corners|399|45.68,-122.58
Zinvié|737|6.62,2.36
Coalcomán de Vázquez Pallares|416|18.78,-103.16
Boone|347|36.22,-81.67
Joinville-le-Pont|141|48.83,2.47
Muniz Freire|574|-20.46,-41.41
São Luís Gonzaga do Maranhão|343|-4.38,-44.67
Seminole|322|27.84,-82.79
Souzas|14|-22.88,-46.96
Monte Azul Paulista|14|-20.91,-48.64
Jianlong|1|29.36,106.19
Ndevana|305|-32.91,27.51
Punta Gorda|322|26.93,-82.05
Rosamond|79|34.86,-118.16
Indiaroba|455|-11.52,-37.51
Campo do Brito|455|-10.73,-37.49
Heckmondwike|30|53.71,-1.68
Longlin|72|33.94,105.07
Gämi|1875|37.91,58.47
Jaguaretama|122|-5.61,-38.77
Lavāsān|41|35.82,51.64
Artik|1544|40.62,43.97
Grottaferrata|130|41.79,12.67
Singampunari|64|10.19,78.42
Moonak|191|29.83,75.89
Palayad|369|11.55,75.63
Alice|305|-32.79,26.83
Pyatykhatky|329|48.41,33.71
Tettnang|497|47.67,9.59
Croatá|122|-4.42,-40.90
Puzi|1|29.63,108.33
Andalucía|123|4.17,-76.17
Shōbudahama|298|38.28,141.06
São Caetano de Odivelas|215|-0.75,-48.02
Baiguan|72|33.97,104.91
Vettaikkaranpudur|64|10.56,76.91
Escuque|1019|9.30,-70.67
Lop|75|37.08,80.18
Pichor|148|25.18,78.19
Bejucal|1863|22.93,-82.39
Charāmaddi|1152|22.64,90.43
Bakarwāla|18|28.67,77.02
Norak|1112|38.39,69.32
Bibo|67|26.53,107.63
Koipādi|369|12.59,74.96
Kafr Sa‘d|867|31.36,31.68
Dera Bugti|201|29.04,69.16
Terra Roxa|156|-24.16,-54.10
Koungou|2648|-12.73,45.20
Cutler|322|25.62,-80.31
Reda|605|54.61,18.35
Kreminna|716|49.05,38.22
Wildeshausen|580|52.89,8.43
Néa Mákri|457|38.09,23.98
Veruela|860|8.07,125.96
Mattoon|113|39.48,-88.37
Baohe|1|30.06,107.70
Brymbo|752|53.07,-3.07
Polohy|431|47.48,36.25
Wels|1113|48.17,14.03
Fermo|1688|43.16,13.72
Campos Belos|208|-13.04,-46.77
El Astillero|1248|43.40,-3.82
Arroyo Grande|79|35.12,-120.59
Matelândia|156|-25.24,-53.98
Varjota|122|-4.19,-40.48
Labo|1203|14.15,122.83
Gatumba|2649|-3.33,29.25
Anacortes|399|48.51,-122.61
Kikube|1090|1.36,31.22
Cobourg|103|43.96,-78.17
Xiaochuan|72|33.68,105.56
Humanes de Madrid|89|40.25,-3.83
Jālq|542|27.60,62.71
Müllheim|497|47.81,7.63
Ishitsuka|946|36.48,140.38
Mucajaí|686|2.44,-60.91
Abaza|1215|52.65,90.09
Long Diền|8|10.48,107.22
Hok Yuen|690|22.31,114.19
Laguna Verde|690|22.31,114.19
Boali|786|4.80,18.13
Monroe|399|47.86,-121.97
Baoro|1834|5.67,15.97
Kadaň|1681|50.38,13.27
Dikodougou|655|9.07,-5.77
Eslam Qaleh|524|34.67,61.07
Boconoito|1198|8.85,-69.98
Rancho Mirage|79|33.74,-116.41
Areia Branca|455|-10.76,-37.32
Korntal|497|48.83,9.12
Eppelborn|1217|49.40,6.97
Shek Kip Mei|666|22.33,114.17
Baihe|72|33.87,104.85
Keta|1434|5.92,0.99
Koersel|563|51.06,5.27
Salamina|662|5.41,-75.49
Debar|2650|41.52,20.52
Limerick|198|40.23,-75.52
Māchai|33|15.79,74.48
Ban Chalong|1766|7.84,98.34
Mililani Mauka / Launani Valley|780|21.48,-157.99
Namminikara|369|10.43,76.25
Eruvādi|64|8.44,77.60
Wilton|1357|41.20,-73.44
Louny|1681|50.36,13.80
Rhenen|743|51.96,5.57
Thara|45|23.97,71.82
Bīdestān|812|36.23,50.12
Tamallalt|323|31.82,-7.51
Jhalidā|65|23.37,85.98
Santa Rosa|639|-10.92,-74.88
Carquefou|832|47.30,-1.49
Benicàssim|382|40.05,0.07
Sulechów|1519|52.08,15.63
Sátoraljaújhely|1327|48.39,21.66
San Vicente|147|6.29,-75.33
Fatehgarh Chūriān|191|31.86,74.96
Aurangabad Cantonment|13|19.88,75.29
L'Eliana|382|39.57,-0.53
Mendes|43|-22.53,-43.73
Memuro-minami|154|42.91,143.04
Tepa|118|7.01,-2.17
Huntington|31|40.87,-73.43
Pārsiān|777|27.21,53.04
Tolosa|790|43.13,-2.08
Nar'yan-Mar|2522|67.64,53.00
Carmelo|2364|-34.00,-58.28
Bingley|30|53.85,-1.84
Umutara|1619|-1.30,30.32
Bad Wildungen|469|51.12,9.12
Cestas|963|44.74,-0.68
Bel Air Rivière Sèche|2651|-20.26,57.75
Ojus|322|25.95,-80.15
Hajdúnánás|1151|47.85,21.43
Kunnummal|369|11.68,75.71
Melzo|235|45.50,9.42
Eupen|1160|50.63,6.04
Cristinápolis|455|-11.48,-37.76
Carnide|579|38.77,-9.18
São João do Rio do Peixe|383|-6.73,-38.45
Santa Fe Springs|79|33.95,-118.09
Visaginas|2469|55.60,26.44
Laja|146|-16.53,-68.38
Yasnogorsk|609|54.48,37.70
Nigrán|887|42.14,-8.81
Camocim de São Félix|187|-8.36,-35.76
Futog|1108|45.24,19.71
Kattur|369|10.37,76.17
Oak Bay|459|48.45,-123.30
Vadamadurai|64|10.44,78.10
Fundão|574|-19.93,-40.40
Tirumala|177|13.68,79.35
Dudelange|2271|49.48,6.09
Balmazújváros|1151|47.62,21.35
Vincennes|360|38.68,-87.53
Campina Verde|110|-19.54,-49.49
Castelnau-le-Lez|582|43.64,3.90
Izazi|1150|-7.20,35.73
Fuki|755|34.63,135.70
Bhogpur|191|31.55,75.64
Patiriyat|369|11.85,75.51
Amsterdam|31|42.94,-74.19
Groot-Brakrivier|61|-34.04,22.23
Durango|425|37.28,-107.88
San Andrés Cuexcontitlán|189|19.36,-99.63
Povorino|306|51.20,42.25
Carmópolis de Minas|110|-20.54,-44.63
Capalaba|105|-27.54,153.20
Guangpu|1|29.34,106.15
Satyāmangala|33|13.02,76.12
Bhattiprolu|177|16.10,80.78
Sakchu-ŭp|900|40.39,125.05
Dumont|914|40.94,-74.00
Nharêa|773|-11.48,16.96
Tubize|1160|50.69,4.20
Blankenberge|563|51.31,3.13
Kahandhale|608|5.75,45.65
Budva|2652|42.29,18.84
Chichén-Itzá|273|20.67,-88.57
Musa Banda/Musa khan kallay|62|34.03,72.48
Chegem|1028|43.57,43.59
Izluchinsk|877|60.98,76.92
Lubata|623|-6.10,37.45
Tarakea|1086|-3.00,37.56
Madizini|623|-6.14,37.64
Barjala|712|23.62,91.36
Amvrosiyivka|354|47.79,38.48
Batié|2159|9.88,-2.92
Changuinola|2653|9.43,-82.52
Belaya Glina|357|46.08,40.87
Hanahan|1379|32.92,-80.02
Serra Preta|111|-12.16,-39.33
Leça da Palmeira|994|41.19,-8.70
Central Point|467|42.38,-122.92
Stony Plain|245|53.53,-114.00
Son Rapinya|658|39.59,2.62
Sint-Genesius-Rode|563|50.75,4.36
Nalloor|64|8.31,77.22
Carlos A. Carrillo|670|18.37,-95.75
Highland|1107|40.43,-111.79
Sir Muttra|94|26.52,77.37
Mahīshādal|65|22.19,87.98
Elizabeth City|347|36.29,-76.25
Azaguié|1405|5.63,-4.08
Dalserf|489|55.73,-3.92
Ptuj|2654|46.42,15.87
Itaberá|14|-23.86,-49.14
Dongchuan|120|37.37,101.84
Newburyport|466|42.81,-70.88
Rockland|466|42.13,-70.92
Lagoa do Carro|187|-7.84,-35.32
Regeneração|363|-6.23,-42.69
Cartagena|811|-33.55,-71.61
Hedge End|30|50.91,-1.30
Yegorlykskaya|290|46.57,40.66
Westbrook|1883|43.68,-70.37
Sandbach|30|53.15,-2.36
Kirsanov|886|52.65,42.73
Kızılcahamam|84|40.47,32.65
Palazzolo sull'Oglio|235|45.60,9.89
Delta del Tigre|2294|-34.76,-56.36
Dumjor|65|22.62,88.25
Teloi Kanan|552|5.72,100.66
Rano|59|11.56,8.58
Tsuha|852|26.66,128.09
Kishaba|852|26.30,127.79
New Mills|30|53.37,-2.00
St. Marys|584|30.73,-81.55
Rangiro|1256|-2.40,29.16
Tres de Mayo|805|18.87,-99.21
Konaklı|240|36.59,31.90
Cary|113|42.21,-88.24
Lackawanna|31|42.83,-78.82
Santo Anastácio|14|-21.98,-51.65
Heng Fa Chuen|2303|22.28,114.24
Kegalle|2124|7.25,80.34
Ourém|215|-1.55,-47.11
Aljaraque|444|37.27,-7.02
Jadcherla|42|16.77,78.14
Noāmundi|238|22.16,85.50
Montecatini-Terme|756|43.88,10.77
Hedehusene|285|55.65,12.20
Barwala|45|22.22,72.07
Rio Claro|43|-22.72,-44.14
Breaza|1226|45.18,25.67
Kawage|869|34.80,136.55
Kabala|1718|9.59,-11.55
Kireka|185|0.35,32.65
Warrenton|1380|-28.11,24.85
Narauli|102|28.49,78.71
Dehāqān|204|31.94,51.65
Guéssabo|682|6.74,-6.95
Arukutti|369|9.87,76.35
Arix|75|36.76,81.61
Arele|75|36.81,81.67
Kolbermoor|213|47.85,12.07
Tiquisio|344|8.56,-74.26
Nīlokheri|232|29.84,76.93
Murudeshwara|33|14.09,74.48
Querência|495|-12.60,-52.20
Miracema do Tocantins|864|-9.57,-48.39
Kurtamysh|861|54.91,64.43
Westerly|1195|41.38,-71.83
Primero de Enero|1381|21.95,-78.43
Anori|135|-3.77,-61.64
Mapastepec|503|15.43,-92.90
Hang Dong|1462|18.69,98.92
Maumelle|1148|34.87,-92.40
Nāteputa|13|17.90,74.75
Loulé|1848|37.14,-8.02
Goulmima|1615|31.69,-4.95
Honnāli|33|14.24,75.65
Wangyao|72|34.88,105.54
Aldrich Bay|2303|22.28,114.22
Callosa de Segura|382|38.12,-0.88
Leland|347|34.26,-78.04
Lívingston|1616|15.83,-88.75
Uetersen|995|53.69,9.66
Karlsfeld|213|48.23,11.48
Titabor Town|334|26.59,94.19
Olho d’Água das Cunhãs|343|-4.14,-45.12
Amos|173|48.57,-78.12
Jocotenango|2146|14.58,-90.74
Samdari|94|25.81,72.58
Oborniki|559|52.65,16.81
Skadovsk|1894|46.11,32.91
Ituaçu|111|-13.81,-41.30
Saiyad-ul-ajaib|18|28.52,77.20
Bang Len|1522|14.02,100.17
Bad Saulgau|497|48.02,9.50
Kasli|272|55.89,60.75
Hranice|1622|49.55,17.73
Montigny-lès-Cormeilles|141|48.98,2.20
Józefów|178|52.14,21.24
Cartaya|444|37.28,-7.15
La Crau|362|43.15,6.07
Changtan|1|30.74,108.60
Khasab|2655|26.18,56.25
Firminy|572|45.39,4.29
Dobrush|591|52.41,31.31
Māsāl|513|37.36,49.13
Maganja|781|-17.31,37.51
Ascot|30|51.41,-0.67
Não-Me-Toque|217|-28.46,-52.82
Palamós|182|41.85,3.13
Filadélfia|111|-10.74,-40.13
Wisconsin Rapids|534|44.38,-89.82
Fátima|111|-10.60,-38.22
Sanniquellie|1923|7.36,-8.71
Outat Oulad Al Haj|279|33.34,-3.70
Kleinmachnow|1212|52.41,13.23
Pudunagaram|369|10.68,76.68
Visoko|437|43.99,18.18
Barrhead|489|55.80,-4.39
San Lorenzo de El Escorial|89|40.59,-4.15
Ranzan|243|36.06,139.32
Lenoir|347|35.91,-81.54
Wittlich|1080|49.99,6.89
Zhirnovsk|321|50.98,44.78
Bayad|45|23.22,73.21
North Massapequa|31|40.70,-73.46
Remígio|383|-6.97,-35.80
Scarsdale|31|41.01,-73.78
Nanuet|31|41.09,-74.01
Vadlapūdi|177|14.31,79.80
Kanjari|45|22.61,72.92
Sinzig|1080|50.54,7.25
Gretna|760|29.91,-90.05
Grumo Nevano|349|40.94,14.26
Bhindār|94|24.50,74.19
Fushë-Krujë|1178|41.48,19.72
Pelahiivka|354|48.11,38.61
Luz|110|-19.80,-45.69
la Nucia|382|38.61,-0.13
Piranvādi|33|15.80,74.48
Sheridan|1904|44.80,-106.96
Tizi Rached|1590|36.67,4.19
Del Remedio|345|14.09,121.31
Zuhres|354|48.01,38.27
Sovetsk|588|57.59,48.96
Vordingborg|2041|55.01,11.91
V.S.K.Valasai (Dindigul-Dist.)|64|10.32,78.15
Privolzhsk|704|57.38,41.29
Chortiátis|850|40.61,23.10
North Amityville|31|40.70,-73.43
Handiā|102|25.36,82.19
Msowero|623|-6.53,37.20
Pontalina|208|-17.52,-49.45
Bondo|1757|3.81,23.69
Avalēpalli|64|12.77,77.86
Narasimhanaickenpalayam|64|11.12,76.94
Rozdilna|350|46.85,30.07
Osuna|444|37.24,-5.10
Adiyanuthu|64|10.33,77.98
Dormentes|187|-8.45,-40.77
Pailin|2656|12.85,102.61
Sarāi Mīr|102|26.03,82.92
Thị Trấn Trùng Khánh|1816|22.84,106.52
Curionópolis|215|-6.10,-49.60
Tekwane|747|-25.48,31.15
Wao|252|7.68,124.67
Trāl|229|33.93,75.12
Arcata|79|40.87,-124.08
Oria|790|43.26,-2.02
Amorebieta|790|43.22,-2.73
Reinheim|469|49.83,8.84
Akalkuva|13|21.55,74.02
Anamizu|626|37.23,136.90
Belterra|215|-2.64,-54.94
Hannibal|616|39.71,-91.36
Kurayyimah|527|32.28,35.60
Major Isidoro|311|-9.53,-36.98
Libiąż|385|50.10,19.32
Cerro Azul|156|-24.82,-49.26
Porciúncula|43|-20.96,-42.04
Nishinoomote|511|30.73,131.00
Nevel’|1123|56.02,29.93
Bastia umbra|1503|43.06,12.55
Pilar|607|14.66,120.57
São José dos Quatro Marcos|495|-15.62,-58.18
Zemio|2657|5.03,25.14
Acqui Terme|372|44.68,8.47
Leer|2658|8.30,30.14
Dabas|1836|47.19,19.31
Salaspils|2659|56.86,24.37
Glossop|30|53.44,-1.95
Bhīkhi|191|30.06,75.53
Sīlappādi|64|10.39,78.01
Holzwickede|317|51.50,7.63
Cercola|349|40.86,14.36
Wahiawā|780|21.50,-158.02
Nima|72|34.00,102.07
Colonial Heights|644|37.27,-77.41
Kulattuppālaiyam|64|10.76,77.58
Bambous|2660|-20.26,57.41
Bohodukhiv|231|50.16,35.52
Orsay|141|48.70,2.19
Choi Hung Estate|675|22.34,114.21
Itanhém|111|-17.17,-40.33
Okpo|68|16.97,96.09
Didam|1238|51.94,6.13
Raduzhnyy|770|56.00,40.34
Rāmachettipālaiyam|64|10.96,76.92
Brakel|317|51.72,9.19
Saint-Amand-les-Eaux|1029|50.45,3.43
Hlybokaye|765|55.14,27.69
Teo|887|42.80,-8.55
Jobabo|838|20.97,-76.30
Seyah Cheshmeh|523|39.07,44.38
Marion|113|37.73,-88.93
Weesp|418|52.31,5.04
Çerkeş|1677|40.81,32.89
Vobkent Shahri|919|40.00,64.50
Qo’shko’pir|1368|41.53,60.35
Tshiame|539|-28.33,28.99
Moita|1520|38.65,-8.99
Colonia|914|40.57,-74.30
Jucurutu|358|-6.03,-37.02
Bexbach|1217|49.35,7.26
Logansport|360|40.75,-86.36
Bilgi|33|16.35,75.62
Taufkirchen|213|48.05,11.62
Krämpfervorstadt|1099|50.98,11.06
Middelkerke|563|51.19,2.82
Zapolyarnyy|804|69.43,30.81
Aporá|111|-11.66,-38.08
Aïn Beni Mathar|556|34.01,-2.03
Oswego|31|43.46,-76.51
Capistrano|122|-4.47,-38.90
Le Pré-Saint-Gervais|141|48.89,2.40
Santa Rosa|573|-23.39,-64.43
Santa María Ajoloapan|189|19.76,-98.96
Lasarte|790|43.27,-2.02
Mendefera|2297|14.89,38.82
Lucé|1383|48.44,1.46
Otahuhu|203|-36.94,174.84
Aprelevka|1027|55.55,37.08
Domodossola|372|46.12,8.29
Maïné Soroa|2032|13.21,12.02
Kostrzyn nad Odrą|1519|52.59,14.65
Monthey|2319|46.25,6.95
Braník|282|50.03,14.42
Les Clayes-sous-Bois|141|48.82,1.99
Nāgamangala|33|12.82,76.75
El Doncello|1272|1.68,-75.28
La Baule-Escoublac|832|47.29,-2.36
Dastgerd|204|32.80,51.66
Dęblin|809|51.56,21.85
Sa‘īr|1300|31.58,35.14
Ipinda|554|-9.48,33.90
Kortenberg|563|50.89,4.54
San Pa Tong|1462|18.63,98.90
Linda|79|39.13,-121.55
Tinton Falls|914|40.30,-74.10
Rawa Mazowiecka|478|51.76,20.25
Tartarugalzinho|581|1.51,-50.91
Shāhpur|183|25.60,84.40
Spennymoor|30|54.70,-1.60
Dāmnagar|45|21.69,71.52
Kasterlee|563|51.24,4.97
Laguilayan|291|6.67,124.52
Youchou|1|28.96,109.14
Arroyo de la Miel|444|36.60,-4.54
Yae|274|34.68,132.53
Korsun-Shevchenkivskyi|949|49.42,31.25
Saýat|1052|38.78,63.88
Cairu|111|-13.49,-39.04
Arpino|349|40.89,14.32
Shiraoi|154|42.55,141.35
Godfrey|113|38.96,-90.19
Tunapuna|2661|10.65,-61.39
Manalur|369|10.49,76.10
Markova|491|52.21,104.22
Portsmouth|1195|41.60,-71.25
Māḩiş|1341|31.99,35.77
Mto wa Mbu|496|-3.35,35.85
Ambaji|45|24.33,72.85
Naaldwijk|364|51.99,4.21
Los Toldos|514|-35.00,-61.04
Kedrovka|537|55.52,86.10
Dorking|30|51.23,-0.33
Munster|580|52.99,10.09
Heinola|1495|61.21,26.04
Lugu|35|23.75,120.75
Kannod|148|22.67,76.74
Uchiza|2083|-8.46,-76.46
Usevia|1141|-7.10,31.23
Toba|869|34.48,136.84
Carmo|43|-21.93,-42.61
Jagiroad|334|26.12,92.20
Labattoir|2662|-12.78,45.28
La Unión|621|37.62,-0.88
Willimantic|1357|41.71,-72.21
Piazza Armerina|471|37.38,14.37
Don Antonio|981|19.87,-98.93
Dniprorudne|431|47.39,35.00
Kampung Jeli|528|5.70,101.83
Quipapá|187|-8.83,-36.01
Liulin|72|34.59,103.50
Kronberg|469|50.18,8.51
Chaguaramas|1270|9.34,-66.25
Patdi|45|23.20,71.79
Calverton|517|39.06,-76.94
Santuario|147|6.14,-75.26
Mahudha|45|22.82,72.94
Oxon Hill|517|38.80,-76.99
Formosa da Serra Negra|343|-6.44,-46.19
Amersham on the Hill|30|51.67,-0.61
Nässjö|1551|57.65,14.70
Luganville|2663|-15.52,167.16
Sacavém|579|38.79,-9.11
Vrouo|682|7.70,-6.55
Pirapemas|343|-3.73,-44.22
Takoma Park|517|38.98,-77.01
Santana do Cariri|122|-7.19,-39.74
Baoutifla|682|7.23,-6.47
Wallingford|1357|41.46,-72.82
Sycamore|113|41.99,-88.69
Makinsk|1344|52.63,70.42
Cocoa|322|28.39,-80.74
Centre de Flacq|2651|-20.19,57.71
Salpêtrière|141|48.84,2.36
Arsanjān|260|29.91,53.31
Belém|383|-6.69,-35.53
Jiuchi|1|30.80,108.37
Kiyawa|1163|11.78,9.61
Bolotnoye|192|55.67,84.39
Mezőkövesd|1327|47.82,20.58
Chettināyakkanpatti|64|10.39,77.98
Abbey Wood|30|51.49,0.11
Gotan|94|26.66,73.74
Volgorechensk|925|57.44,41.16
Ngora|1563|1.43,33.78
Kisoro|1090|-1.29,29.68
Martinsburg|2106|39.46,-77.96
Diepenbeek|563|50.91,5.42
Elias Fausto|14|-23.04,-47.37
Gbabam|729|5.47,-5.59
Mangalam|64|11.10,77.27
La Concepción|1739|8.52,-82.62
Tharu Shah|17|26.94,68.12
Berezhany|1069|49.45,24.94
Babenhausen|469|49.97,8.95
Quisqueya|1101|18.56,-69.41
La Breita|486|-4.26,-80.89
Ingá|383|-7.28,-35.60
Marco Island|322|25.94,-81.72
Lessines|1160|50.71,3.84
Tiffin|346|41.11,-83.18
Flórina|2276|40.78,21.41
Myślenice|385|49.83,19.94
Banté|2190|8.41,1.89
Sin-le-Noble|1029|50.36,3.13
Azamino|81|35.57,139.54
Toul|930|48.68,5.89
Killarney|1059|25.05,-77.42
Peddanāyakkanpālaiyam|64|11.65,78.51
Zimovniki|290|47.15,42.47
Utebo|443|41.71,-1.00
Rutigliano|854|41.01,17.01
Albert Lea|697|43.65,-93.37
Golden Triangle|440|38.91,-77.04
Reftinskiy|216|57.09,61.68
Bad Aibling|213|47.86,12.01
Deba|535|10.21,11.39
Zwaag|418|52.67,5.08
Moreton|30|53.40,-3.12
Pozoblanco|444|38.38,-4.85
Biddulph|30|53.12,-2.18
Velp|1238|51.99,5.97
Hohenems|2052|47.36,9.69
Fresno|562|5.15,-75.04
Baybay|977|10.68,124.80
Paraibuna|14|-23.39,-45.66
Bishopstoke|30|50.97,-1.33
Kongsberg|1587|59.67,9.65
Bairnsdale|53|-37.82,147.61
Igbor|730|7.45,8.61
Bhuwāna|94|24.62,73.71
Enem|1382|44.93,38.91
Ribera|471|37.50,13.27
Eshowe|87|-28.89,31.47
Güimar|739|28.31,-16.41
Kothanallur|64|8.28,77.31
Svobody|664|44.03,43.05
Correntes|187|-9.13,-36.33
Dolný Kubín|1755|49.21,19.30
Wakimachi|955|34.07,134.15
Kobyłka|178|52.34,21.20
Sint-Gillis-Waas|563|51.22,4.12
Alto Araguaia|495|-17.31,-53.22
Garching|213|48.25,11.65
Esquimalt|459|48.44,-123.41
Jona|1794|47.23,8.84
Yumurtalık|168|36.77,35.79
‘Eyn-e Do|378|31.35,48.60
Terenos|351|-20.44,-54.86
South Hadley|466|42.26,-72.57
Goražde|437|43.67,18.98
Halver|317|51.19,7.50
Ferndown|30|50.81,-1.90
Atima|2120|14.93,-88.49
Tai Shui Hang|596|22.41,114.22
Huercal-Overa|444|37.39,-1.94
Bālugān|267|19.73,85.22
Hazorasp|1368|41.32,61.07
Yachi|1006|38.42,140.31
Ixtapan de la Sal|189|18.84,-99.68
Pleszew|559|51.90,17.79
São Miguel do Tapuio|363|-5.50,-41.32
Shaw|440|38.91,-77.02
El Carmen de Chucurí|518|6.70,-73.51
Ebino|710|32.05,130.84
Ocean Springs|1332|30.41,-88.83
Frankenberg|469|51.06,8.80
Bellaria-Igea Marina|721|44.14,12.47
Yongcheng|1|29.02,106.82
Templin|1212|53.12,13.50
Kherli|94|27.27,76.99
‘Anjarah|1476|32.31,35.75
Rahimatpur|13|17.59,74.20
Cariré|122|-3.95,-40.47
Parets del Vallès|182|41.57,2.23
Naushahro Firoz|17|26.84,68.12
Candelaria|2403|18.40,-66.21
Marseille 16|362|43.36,5.33
Nangavaram|64|10.87,78.54
Hinsdale|113|41.80,-87.94
Padmapur|267|21.00,83.07
Yangjiaying|56|39.48,111.69
Brightwood|440|38.96,-77.03
Ciénaga de Oro|599|8.87,-75.62
Pipili|267|20.11,85.83
Kotsyubynske|1130|50.49,30.33
Mühldorf|213|48.25,12.52
Sigatoka|2048|-18.14,177.51
Santiago Momoxpan|180|19.07,-98.27
Tijucas do Sul|156|-25.93,-49.18
New Castle|360|39.93,-85.37
Colbún|1171|-35.69,-71.41
Vittal|33|12.76,75.10
Koratti|369|10.27,76.35
Winthrop|466|42.38,-70.98
San Vito dei Normanni|854|40.66,17.71
Altai|2664|46.37,96.26
Babana|676|10.43,3.81
Äänekoski|1354|62.60,25.73
Pio IX|363|-6.84,-40.61
Chaita|183|25.77,85.88
Lindenwold|914|39.82,-75.00
Jiayi|75|36.85,81.64
Egbe|611|8.22,5.51
Negotin|253|44.23,22.53
Restrepo|837|4.26,-73.56
Shirhatti|33|15.23,75.58
Covilhã|2346|40.28,-7.51
Iati|187|-9.05,-36.85
Devgarh|94|25.53,73.91
Stowbtsy|1420|53.48,26.74
Muroto-misakicho|817|33.29,134.17
Ashtarak|2665|40.30,44.36
Gobu|1176|40.40,49.71
Zaysan|839|47.47,84.87
Istiqlol|934|40.57,69.64
Butunduzi|1090|0.55,30.85
Abejorral|147|5.79,-75.43
Ararat|2515|39.85,44.69
Boqueirão|383|-7.48,-36.13
Tapolca|1993|46.88,17.44
Bay City|131|28.98,-95.97
Yondó|147|7.01,-73.91
Ubaitaba|111|-14.31,-39.32
Schmelz|1217|49.43,6.85
Gjøvik|2407|60.80,10.69
Goris|2353|39.51,46.34
Alumínio|14|-23.54,-47.26
Baoding|1|29.75,105.76
Hopkins|697|44.92,-93.46
Bargi|148|22.99,79.88
Aci Castello|471|37.56,15.15
Ad Dasmah|1956|29.36,48.00
Gameleira|187|-8.58,-35.39
Dunbage|75|38.86,77.50
Mölnlycke|500|57.66,12.12
Allendale|475|42.97,-85.95
Maharda|631|35.25,36.57
Paipu|97|19.64,109.16
Ovrīn|41|35.55,51.13
Back Bay|466|42.35,-71.09
Ware|30|51.81,-0.03
Jarwal|102|27.16,81.54
Villeneuve-le-Roi|141|48.74,2.40
Água Branca|363|-5.89,-42.64
Compostela|813|21.24,-104.90
Wo Che|596|22.39,114.19
Menasha|534|44.20,-88.45
Sagrada Familia|1171|-35.00,-71.38
Nichlaul|102|27.31,83.73
Słubice|1519|52.35,14.56
Chon Daen|2074|16.19,100.86
Alipur|504|33.65,73.18
Palos Hills|113|41.70,-87.82
Zeralda|126|36.71,2.84
Bianouan|1433|6.01,-3.19
Salonta|1216|46.80,21.65
Haar|213|48.11,11.73
Kānke|238|23.43,85.32
Prunedale|79|36.78,-121.67
Vazhapadi|64|11.66,78.40
Arroio Grande|217|-32.24,-53.09
Chinde|781|-18.58,36.46
Culpeper|644|38.47,-78.00
Stevenson Ranch|79|34.39,-118.57
Achhībal|229|33.68,75.22
Baffa|62|34.44,73.22
La Paz|2666|14.32,-87.68
Middelharnis|364|51.76,4.17
Kronberg Tal|469|50.18,8.50
Romano di Lombardia|235|45.52,9.75
Papanasam|64|10.93,79.27
Tai Mei Tuk|933|22.47,114.23
Pangtara|1200|20.94,96.66
South Houston|131|29.66,-95.24
Heroica Ciudad de Tlaxiaco|988|17.27,-97.68
Gadani|201|25.12,66.73
Tebela|1142|6.71,37.77
Kobuleti|1040|41.83,41.78
Miramichi|1709|47.03,-65.50
Raipur|94|26.04,74.02
Ramada|579|38.80,-9.19
Chaves|2667|41.74,-7.47
Palo|977|11.16,124.99
Esperanza|1203|11.74,124.04
Dursunbey|1033|39.59,28.63
Tājpur|102|29.16,78.48
Kampung Simpang Renggam|367|1.83,103.30
Anadia|311|-9.68,-36.30
Kadogawa|710|32.47,131.65
Nyborg|1224|55.31,10.79
Saint-Jean-de-la-Ruelle|1383|47.91,1.86
Bānki|267|20.38,85.53
Settiyārpatti|64|9.39,77.49
Kirksville|616|40.19,-92.58
Batemans Bay|51|-35.71,150.18
Apicum-Açu|343|-1.53,-45.08
Hopa|2460|41.39,41.42
Negotino|2668|41.88,20.88
Zielonka|178|52.30,21.16
Malacacheta|110|-17.84,-42.08
Morlaix|1061|48.58,-3.83
North Guwāhāti|334|26.20,91.72
Vredefort|539|-27.01,27.36
Maltby|30|53.42,-1.20
Ivanovka|1837|42.89,75.08
Tallmadge|346|41.10,-81.44
Presidente Sarney|343|-2.59,-45.36
Niagara-on-the-Lake|103|43.26,-79.09
Madhuban|183|26.44,85.14
North Babylon|31|40.72,-73.32
Axochiapan|805|18.50,-98.75
Lat Yao|1746|15.75,99.79
Liuyin|1|29.96,106.61
Piratini|217|-31.45,-53.10
Sigli|953|5.38,95.96
Boujniba|1114|32.90,-6.77
Thị Trấn Ba Chẽ|948|21.27,107.28
Kamigotō|702|32.98,129.08
Montemurlo|756|43.93,11.04
Walcourt|1160|50.25,4.44
Laflèche|173|45.50,-73.47
Jatāra|148|25.01,79.05
Bānapur|267|19.78,85.17
Villa del Rosario|143|-31.55,-63.54
Brasnorte|495|-12.12,-58.00
Aginskoye|785|51.11,114.54
Mesquite|477|36.81,-114.07
Bendorf|1080|50.42,7.58
Carigara|977|11.30,124.68
Denizciler|714|36.64,36.21
Kholmskiy|357|44.85,38.38
Palera|148|25.02,79.23
Baymak|293|52.59,58.31
Puerto Rico|868|-26.81,-55.02
Ilām|1018|26.91,87.93
Taşköprü|1475|41.51,34.21
Warminster|30|51.20,-2.18
Indri|232|29.88,77.06
Ariccia|130|41.72,12.67
Xiaba|1|29.12,106.51
Progreso de Obregón|981|20.25,-99.19
Gwadabawa|307|13.36,5.24
Kalmthout|563|51.38,4.48
Quillón|1346|-36.75,-72.47
Karukh|524|34.48,62.59
Tuantian|48|24.71,98.65
New Philadelphia|346|40.49,-81.45
Villa Sarmiento|514|-34.63,-58.57
Arbatache|1999|36.64,3.37
Bodrī|315|22.02,82.11
Pennāgaram|64|12.13,77.90
Kallūr Tekkumuri|369|10.24,76.32
Urucuia|110|-16.13,-45.74
Radlin|901|50.05,18.48
Sylvan Lake|245|52.31,-114.08
Arta|2669|11.53,42.85
Dharmapuram|64|8.12,77.39
Porriño|887|42.16,-8.62
Ciudad de Huitzuco|462|18.31,-99.33
Bu’aale|2178|1.08,42.58
Depālpur|148|22.85,75.54
Nizhnyaya Salda|216|58.08,60.72
Saint Matthews|490|38.25,-85.66
Miharu|769|37.43,140.48
Yovon|1112|38.31,69.04
Nueva Granada|594|9.80,-74.39
Al-Minyā al-Jadīdah|911|28.09,30.81
Portogruaro|978|45.78,12.84
Nanganga|1392|-10.38,39.15
Beli|1525|7.86,10.97
Vysočany|282|50.11,14.52
Mūndwa|94|27.06,73.82
Tembedgha|1958|16.24,-8.17
Wijk bij Duurstede|743|51.97,5.34
Saint-Lin-Laurentides|173|45.85,-73.77
Maitland|322|28.63,-81.36
Auhammadpur Mājri|18|28.73,77.04
Tādigadapa|177|16.47,80.70
Cruz do Espírito Santo|383|-7.14,-35.09
Illela|307|13.73,5.30
Vovchansk|231|50.29,36.94
Walton-on-the-Naze|30|51.85,1.27
Montargis|1383|48.00,2.73
Tzaneen|940|-23.83,30.16
Broken Hill|51|-31.97,141.45
Atuntaqui|1091|0.33,-78.22
North Aurora|113|41.81,-88.33
Al ‘Ayzarīyah|1300|31.77,35.27
Safety Harbor|322|27.99,-82.69
Fīrūzkūh|41|35.76,52.77
Skvyra|1130|49.73,29.66
Valley East|103|46.64,-81.00
Maliu|1|31.43,108.24
Murcia|620|10.61,123.04
Yorosso|783|12.36,-4.78
Peçanha|110|-18.55,-42.56
Calangute|1607|15.54,73.76
Akhaltsikhe|2670|41.64,42.99
Panórama|850|40.59,23.03
Andahuaylas|1831|-13.66,-73.39
Rio Pomba|110|-21.27,-43.18
Sarāi Ākil|102|25.38,81.51
Garba Tula|1771|0.53,38.52
Renningen|497|48.77,8.94
Tanji|1634|13.35,-16.79
Parit Raja|367|1.87,103.11
North Canton|346|40.88,-81.40
Rosana|14|-22.58,-53.06
Nalerigu|2671|10.53,-0.37
Obispos|718|8.61,-70.10
Ciriè|372|45.23,7.60
Nova Era|110|-19.75,-43.04
Nīsang|232|29.69,76.75
Panoor|369|11.76,75.58
Soisy-sous-Montmorency|141|48.99,2.30
Bad Tölz|213|47.76,11.56
Bischheim|930|48.62,7.75
Amet|94|25.31,73.93
Matões do Norte|343|-3.63,-44.56
Bareta|191|29.86,75.70
Le Roux|61|-33.89,19.10
Flers|1210|48.74,-0.57
Puthūr|369|10.49,76.28
Kavisuryanagar|267|19.58,84.76
San Pedro|1903|17.92,-87.97
Nordstadt|580|52.39,9.72
Nümbrecht|317|50.90,7.54
Pedregal|1739|8.38,-82.43
Kadoorie|690|22.32,114.18
Aoi|23|35.77,139.82
Hāt Piplia|148|22.77,76.30
East Hemet|79|33.74,-116.94
Delcevo|2672|41.97,22.77
Viradouro|14|-20.87,-48.30
Ban Phe|1583|12.63,101.44
Saraktash|531|51.79,56.36
Ban Selaphum|2241|16.02,103.95
Bhundsi|232|28.35,77.06
Sapeaçu|111|-12.73,-39.18
Hongguang Qidui|40|38.73,106.29
Viljandi|2673|58.36,25.59
Oi Man Estate|690|22.31,114.18
Zaïbo|682|6.99,-6.67
Ranst|563|51.19,4.57
Borda da Mata|110|-22.27,-46.17
Marly-le-Roi|141|48.87,2.08
Oerlinghausen|317|51.95,8.66
Naregal|33|15.57,75.81
White Oak|517|39.04,-76.99
Radford|644|37.13,-80.58
Deux-Montagnes|173|45.53,-73.90
San Rafael de Onoto|1198|9.68,-68.97
Bermo|238|23.79,85.94
Shioiri|689|34.16,133.85
Lyepyel’|765|54.88,28.70
Khongapani|315|23.19,82.16
Huilango|189|19.68,-99.26
Tillmans Corner|1110|30.59,-88.18
Les Coteaux|173|45.28,-74.23
Pādegān-e Manjīl|513|36.74,49.42
Ducos|1687|14.58,-60.97
Maganoy|252|6.86,124.44
São Domingos do Prata|110|-19.86,-42.97
Abelardo Luz|456|-26.56,-52.33
Bukit Rambai|520|2.26,102.18
Lattes|582|43.57,3.90
Pécel|1836|47.49,19.34
El Asintal|1678|14.60,-91.73
Joaquim Gomes|311|-9.13,-35.75
Central Saanich|459|48.57,-123.42
Mareth|1568|33.62,10.29
Vila Bela da Santíssima Trindade|495|-15.01,-59.95
Louth|30|53.37,-0.00
Detroit-Shoreway|346|41.48,-81.73
Mirandola|721|44.89,11.07
Bukit Gemuroh|1065|5.30,100.21
Chudovo|1081|59.12,31.68
Gelligaer|752|51.66,-3.26
Wamba|984|2.15,27.99
Kralupy nad Vltavou|1854|50.24,14.31
Lebbeke|563|51.00,4.13
Bagdogra|65|26.70,88.31
Indergarh|102|26.94,79.67
Boksitogorsk|1689|59.48,33.85
Moosburg|213|48.47,11.94
Kantyshevo|1283|43.23,44.63
Wittstock|1212|53.16,12.48
Wilton|31|43.18,-73.74
Lāsalgaon|13|20.14,74.24
Sleaford|30|53.00,-0.41
Yasnyy|531|51.04,59.87
Houba|1|31.21,108.51
San Giovanni in Fiore|1221|39.25,16.70
Kommunar|1689|59.62,30.39
Aileu|2674|-8.73,125.57
Pombal|1454|39.92,-8.63
Mers El Kheir|186|33.86,-6.93
Huoshilafu|75|37.87,76.70
Gavrilov-Yam|499|57.30,39.85
Qarqūzah|1162|32.75,12.84
Anoka|697|45.20,-93.39
Bulgan|2675|48.81,103.53
Ezzouhour|1087|35.79,10.58
San Bonifacio|978|45.40,11.27
Mehtar Lām|2676|34.67,70.21
Al Hilāliyya|815|14.94,33.23
East Cleveland|346|41.53,-81.58
Sudbury|466|42.38,-71.42
Ilongero|1050|-4.67,34.87
Bhopalwala|11|32.43,74.36
Wervik|563|50.78,3.04
Tonj|1779|7.27,28.68
Saint-Cyr-sur-Loire|1383|47.40,0.67
Phirangipuram|177|16.29,80.26
Edakkazhiyūr|369|10.62,76.00
Agropoli|349|40.35,14.99
Padre Paraíso|110|-17.07,-41.48
Jianshan|1|31.43,108.90
Haydock|30|53.47,-2.68
Rathfarnham|318|53.30,-6.28
Polyarnyy|804|69.20,33.44
Ejea de los Caballeros|443|42.13,-1.14
Riva del Garda|1501|45.89,10.84
Nārsala|13|21.09,79.14
Paolo VI|854|40.52,17.27
Plainville|1357|41.67,-72.86
Keezhkulam|64|8.23,77.19
Germasógeia|1331|34.72,33.08
Meerane|530|50.85,12.46
Discovery Park|840|22.38,114.11
Jalalpore|45|20.95,72.90
Sidi Allal El Bahraoui|186|34.01,-6.53
Kawasaki|194|33.60,130.81
Chhala|45|23.31,72.77
Poptún|2382|16.33,-89.42
Eman|97|19.86,109.26
Fos-sur-Mer|362|43.44,4.94
Mae Ramat|2170|16.98,98.52
Castelfranco Emilia|721|44.59,11.05
Říčany|1854|49.99,14.65
Cham|213|49.23,12.66
Otacílio Costa|456|-27.48,-50.12
La Cruz|811|-32.83,-71.23
Lom Sak|2074|16.78,101.24
Arcueil|141|48.80,2.33
Oberasbach|213|49.42,10.96
Sivagirippatti|64|10.45,77.53
La Pineda|182|41.08,1.18
Valenza|372|45.01,8.64
Āthagarh|267|20.52,85.63
Huimin|48|22.26,100.08
Ada|446|34.77,-96.68
Middletown|1195|41.55,-71.29
Onex|1154|46.18,6.10
Lakhnādon|148|22.60,79.60
Hokmali|1176|40.43,49.74
Kemer|240|36.60,30.56
Namavundu|1563|0.36,33.82
Tres Valles|670|18.24,-96.14
Haukipudas|1105|65.18,25.35
Mountsorrel|30|52.72,-1.15
Lewes|30|50.87,0.01
Erlang|1|30.36,105.99
Thorne|30|53.61,-0.96
Tiszaújváros|1327|47.93,21.08
Glassmanor|517|38.82,-77.00
South Orange|914|40.75,-74.26
Stabroek|563|51.33,4.37
Loikaw|2677|19.68,97.21
Fuyong|4|22.67,113.82
Fomboni|2678|-12.29,43.74
Zolder|563|51.02,5.31
Idylwood|644|38.90,-77.21
Yabuki|769|37.20,140.32
Seabrook|517|38.97,-76.85
Kouka|1493|13.43,-1.61
Calceta|836|-0.85,-80.16
Durant|446|33.99,-96.37
Santo Antônio do Amparo|110|-20.95,-44.92
Talwandi Bhai|191|30.86,74.93
Takhatgarh|94|25.32,73.00
Benoy|1177|8.98,16.32
Lingolsheim|930|48.56,7.68
Préveza|1898|38.96,20.75
Adam|1759|22.38,57.53
Killingly Center|1357|41.84,-71.87
Kings Park|31|40.89,-73.26
Saint-Augustin-de-Desmaures|173|46.74,-71.45
Moïssala|2030|8.34,17.77
Michelstadt|469|49.68,9.00
Haslemere|30|51.09,-0.71
Fornacelle|756|43.92,11.04
Dadhar|201|29.47,67.65
Calne|30|51.44,-2.01
Mūlki|33|13.09,74.79
Arinos|110|-15.92,-46.11
Wörth am Rhein|1080|49.05,8.26
Kāttatturai|64|8.28,77.28
Canby|467|45.26,-122.69
Chiquinquirá|174|10.44,-71.65
Bhānpurī|315|21.09,80.93
Evington|30|52.60,-1.07
Kulasegaram|64|8.36,77.30
Khabarābād|41|35.54,51.15
Cassano d'Adda|235|45.53,9.52
Vitré|1061|48.12,-1.21
Poplar Bluff|616|36.76,-90.39
Deori|315|22.10,82.27
Nilagiri|267|21.46,86.77
Nhà Bè|8|10.70,106.74
San Salvador El Seco|180|19.13,-97.64
Tui|887|42.05,-8.64
Casa Blanca|180|19.04,-98.12
Mannarai|64|11.12,77.37
Suvorovskaya|664|44.19,42.66
Schlüchtern|469|50.35,9.53
Pollença|658|39.88,3.02
Glanerbrug|1333|52.22,6.97
Mala|1214|-12.66,-76.63
Ouaké|1653|9.66,1.38
Maynooth|318|53.38,-6.59
Jagalūr|33|14.52,76.34
Ajara|13|16.12,74.21
Bhikshāndārkovil|64|10.88,78.70
Moraga|79|37.83,-122.13
Quelfes|1848|37.06,-7.82
Venturosa|187|-8.57,-36.87
Vitry-le-François|930|48.72,4.58
Friern Barnet|30|51.61,-0.16
Sonobe|1048|33.42,130.50
Kretinga|1258|55.89,21.24
Gongtan|1|28.91,108.35
Palangarai|64|11.20,77.31
Chenini Nahal|1568|33.87,10.06
Slaný|1854|50.23,14.09
Virajpet|33|12.20,75.81
Pieksämäki|2065|62.30,27.13
Arsk|261|56.09,49.88
Əhmədbəyli|2589|39.88,48.39
Nārnaund|232|29.22,76.14
Tak Bai|2126|6.26,102.05
Cocal do Sul|456|-28.60,-49.32
Pudūr|64|11.44,77.68
Krommenie|418|52.50,4.76
Fada|2679|17.19,21.58
Otrokovice|1824|49.21,17.54
Rožnov pod Radhoštěm|1824|49.46,18.14
Bālugaon|267|20.18,85.11
Ílhavo|1756|40.60,-8.67
Torvaianica|130|41.62,12.46
Amarante|363|-6.24,-42.85
Kangaba|1439|11.93,-8.42
Massapequa Park|31|40.68,-73.46
Puerto Triunfo|147|5.87,-74.64
Elbeuf|1210|49.29,1.00
Irivēri|369|11.86,75.47
Cipó|111|-11.10,-38.51
Heilbad Heiligenstadt|1099|51.38,10.14
Navalmoral de la Mata|1345|39.89,-5.54
Bilthra|102|26.13,83.89
Alnāvar|33|15.43,74.74
Resplendor|110|-19.33,-41.26
Nantwich|30|53.07,-2.52
Tekkeköy|723|41.21,36.46
Kuna|1039|43.49,-116.42
Khowa|305|-31.33,27.85
Lima Duarte|110|-21.84,-43.79
Tuchang|1|29.93,106.49
Passagem Franca|343|-6.18,-43.78
Iyesi|422|6.66,3.18
Gribanovskiy|306|51.45,41.96
Foley|1110|30.41,-87.68
Lalla Mimouna|186|34.85,-6.07
Bahé-Blaon|1025|6.67,-7.34
Promyshlennaya|537|54.91,85.64
Palmarito Tochapan|180|18.90,-97.64
Cambundi Catembo|642|-10.08,17.55
Cambundi|642|-7.47,17.04
Sanxenxo|887|42.40,-8.81
Parede|579|38.69,-9.35
Kibara|1218|-2.15,33.45
Carnaubal|122|-4.17,-40.94
Buritama|14|-21.07,-50.15
Itacarambi|110|-15.10,-44.09
Anaimalai|64|10.58,76.93
Ruskin|322|27.72,-82.43
Sīmīn Shahr|1016|37.01,54.23
Jamay|219|20.29,-102.71
Bossembélé|786|5.27,17.65
Hermiston|467|45.84,-119.29
Nehram|1635|39.12,45.46
Terra Boa|156|-23.77,-52.44
Siwei|49|38.02,114.15
Sitangkai|252|4.66,119.40
Laem Ngop|2245|12.17,102.39
Lérida|562|4.86,-74.91
Nederland|131|29.97,-93.99
Banabuiú|122|-5.31,-38.92
Bramhall|30|53.36,-2.17
Guru Har Sahāi|191|30.71,74.40
Wolfratshausen|213|47.91,11.42
Wudong|1|30.21,107.34
Araruna|383|-6.56,-35.74
Glen Parva|30|52.59,-1.17
Tsuiki|194|33.67,131.04
Breyten|747|-26.30,29.99
Petawawa|103|45.89,-77.28
Lospalos|2680|-8.52,127.00
Greenfield|79|36.32,-121.24
Blomberg|317|51.94,9.09
Tangla|334|26.66,91.91
Ngerengere|623|-6.75,38.12
Heishui|1|29.06,108.80
Cacimba de Dentro|383|-6.64,-35.79
Condeúba|111|-14.90,-41.97
Kochkor-Ata|1489|41.04,72.48
Korsholm|1853|63.11,21.68
Ashwaubenon|534|44.48,-88.07
Dolores|2183|-33.53,-58.22
Tena|2681|-1.00,-77.81
Santa Bárbara|1784|14.44,-91.23
Yirkā|1783|32.95,35.21
Falköping|500|58.17,13.55
Barrett Town|1740|18.51,-77.80
Serinhisar|858|37.58,29.27
Chisasa|875|-12.11,25.50
Jirāba|20|23.91,90.32
Pebane|781|-17.26,38.13
Radzionków|901|50.40,18.90
Châtelineau|1160|50.41,4.52
Zaslawye|1420|54.01,27.27
Mendarda|45|21.32,70.44
Luduş|1117|46.48,24.10
Traiguén|1034|-38.25,-72.67
Longshe|1|29.53,108.21
Massaranduba|456|-26.61,-49.01
Harlesden|30|51.54,-0.25
Poção de Pedras|343|-4.75,-44.94
Romsey|30|50.99,-1.50
Primrose Place|30|52.56,-0.11
Berga|182|42.10,1.85
Kanifing|803|13.45,-16.67
Tanque Novo|111|-13.55,-42.49
Playa del Ingles|739|27.76,-15.58
Międzyrzec Podlaski|809|51.99,22.78
Live Oak|79|36.98,-121.98
Altinópolis|14|-21.03,-47.37
Brockley|30|51.46,-0.04
Cássia|110|-20.58,-46.92
Tejuçuoca|122|-3.99,-39.58
Juquiá|14|-24.32,-47.63
Tradate|235|45.71,8.91
São Paulo de Frades|1391|40.25,-8.39
Eiras|1391|40.25,-8.42
Morocelí|1046|14.12,-86.87
Devínska Nová Ves|677|48.21,16.98
Toay|1603|-36.67,-64.38
Perdizes|110|-19.35,-47.29
Bom Sucesso|110|-21.03,-44.76
Sake|905|-1.57,29.04
Castilleja de la Cuesta|444|37.39,-6.05
Monsenhor Tabosa|122|-4.79,-40.06
Taleigao|1607|15.47,73.83
Albadéria|1537|9.55,-10.10
Balāţah|1300|32.21,35.29
Veracruz|1786|8.89,-79.62
Mahayag|320|8.12,123.45
Itaquitinga|187|-7.67,-35.10
Wanshui|67|26.74,107.99
Bristol|644|36.60,-82.19
Pallasovka|321|50.05,46.89
Novoul’yanovsk|487|54.15,48.39
Derhachi|231|50.11,36.12
Zossen|1212|52.22,13.45
Terzigno|349|40.80,14.49
Steenwijk|1333|52.79,6.12
Ipaba|110|-19.41,-42.42
Okolona|490|38.14,-85.69
Selb|213|50.17,12.13
Mboursou Léré|1846|9.76,14.15
Bayside|79|40.84,-124.06
Sa‘ādat Shahr|260|30.08,53.13
Kepala Batas|1065|5.52,100.43
Haaltert|563|50.91,4.00
Jāwad|148|24.60,74.86
Dutse|1163|11.76,9.34
Adustina|111|-10.53,-38.10
San Salvador Atenco|189|19.55,-98.92
Tirebolu|1474|41.01,38.81
Wyckoff|914|41.01,-74.17
Pouso Redondo|456|-27.26,-49.93
Uttarkāshi|571|30.73,78.44
Basukinath|238|24.39,87.09
San Salvo|1511|42.04,14.73
Gualaceo|481|-2.89,-78.78
Al-'Alūaṣ|1153|32.71,13.97
Rožňava|1073|48.66,20.54
Phu Khiao|1974|16.38,102.13
Woodmere|31|40.63,-73.71
Wenjī|638|8.45,39.28
Ciudad Guadalupe Victoria|160|32.29,-115.10
Kampung Bertam Ulu|520|2.29,102.19
Bom Jesus do Tocantins|215|-5.05,-48.61
Gubadag|1156|42.08,59.95
Corbélia|156|-24.80,-53.31
Gescher|317|51.95,7.00
Ipueiras|363|-7.03,-40.45
La Azulita|879|8.71,-71.44
Belo Campo|111|-15.04,-41.26
Albenga|519|44.05,8.22
Caconde|14|-21.53,-46.64
Sashiōgi|243|35.91,139.58
Ayyalur|64|10.48,78.16
Hexing|1|30.74,107.82
Elmschenhagen|995|54.29,10.19
Kolaccheri|369|11.98,75.42
Busko-Zdrój|1190|50.47,20.72
Huntington|360|40.88,-85.50
Imperial|79|32.85,-115.57
Nāranammālpuram|64|8.76,77.74
Sakassou|381|7.45,-5.29
Puma|1050|-5.00,34.73
Boumia|1114|32.72,-5.10
Mata Roma|343|-3.62,-43.11
San Esteban|811|-32.80,-70.58
Blantyre|489|55.80,-4.09
Albolote|444|37.23,-3.66
Chālakilakākara|369|11.85,75.44
Shaktinagar|33|16.36,77.36
Piquet Carneiro|122|-5.80,-39.42
Pokachi|877|61.72,75.37
Amroli|45|21.25,72.84
Chalāla|45|21.41,71.17
Wayne|475|42.28,-83.39
Ibititá|111|-11.55,-41.98
Banaz|753|38.74,29.75
Pradópolis|14|-21.36,-48.07
Ardea|130|41.61,12.54
Condeixa-a-Nova|1391|40.11,-8.50
White Settlement|131|32.76,-97.46
Jenipapo dos Vieiras|343|-5.37,-45.64
Samālka|18|28.53,77.09
Kozienice|178|51.58,21.55
Sítio Novo|343|-5.88,-46.70
Vimodrone|235|45.51,9.29
Guapiara|14|-24.18,-48.53
Cidreira|217|-30.18,-50.21
Xiulin|35|24.12,121.63
Svalyava|1304|48.55,22.99
Pedra Branca do Amapari|581|0.78,-51.94
Ramsbottom|30|53.65,-2.32
Mēppādam|369|9.32,76.49
Horasan|407|40.04,42.16
Serra Dourada|111|-12.76,-43.95
Crixás|208|-14.55,-49.97
Tangfang|1|31.39,109.31
Minaminagareyama|327|35.84,139.90
Mariakerke|563|51.07,3.68
Indiara|208|-17.14,-49.99
Mémót|2395|11.83,106.18
Lutuhyne|716|48.40,39.21
Takanini|203|-37.04,174.93
Kaouéni|2021|-12.77,45.22
Grand Gosier|1407|18.19,-71.92
Eloy|188|32.76,-111.55
Madambakkam|64|12.85,80.05
Paulino Neves|343|-2.72,-42.53
Trentola-Ducenta|349|40.98,14.17
Beckley|2106|37.78,-81.19
Nongpoh|1374|25.90,91.88
Visé|1160|50.74,5.70
Conglin|1|29.03,106.97
Mahiari|65|22.59,88.24
Porteiras|122|-7.53,-39.12
Souto Soares|111|-12.09,-41.64
Plast|272|54.37,60.81
Naraina|94|26.79,75.21
Kokōtamangalam South|369|9.68,76.36
Mentana|130|42.04,12.64
Ilhota|456|-26.90,-48.83
Alfragide|579|38.73,-9.22
Ouinhi|1523|7.08,2.48
Gossau|1794|47.42,9.25
Monzón|443|41.91,0.19
Mahébourg|2682|-20.41,57.70
Broad Ripple|360|39.87,-86.14
Bredbury|30|53.42,-2.12
Teonthar|148|24.98,81.64
Kiruna|1781|67.86,20.23
El Segundo|79|33.92,-118.42
Jigani|33|12.79,77.64
Ribeirópolis|455|-10.54,-37.42
Wakaf Baharu|528|6.12,102.20
Sumé|383|-7.67,-36.88
Solânea|383|-6.75,-35.66
Nayāgarh|267|20.13,85.10
Nerviano|235|45.55,8.98
Kusum Pur|18|28.55,77.16
Hochheim am Main|469|50.01,8.35
Benešov|1854|49.78,14.69
Mwingi|2412|-0.94,38.06
São Sepé|217|-30.16,-53.57
Den Chai|2249|17.98,100.05
Piranga|110|-20.68,-43.30
Poio|887|42.45,-8.69
Chisec|1120|15.81,-90.29
Takatsukadai|755|34.58,135.73
Río Blanco|1571|12.93,-85.22
Heysham|30|54.04,-2.89
Eravattūr|369|11.58,75.74
Holden|466|42.35,-71.86
Tapauá|135|-5.63,-63.18
Taxkowrük|75|43.89,81.31
Karratha|124|-20.74,116.85
Villaquilambre|876|42.65,-5.56
Maghar|102|26.76,83.13
São Pedro da Cova|994|41.14,-8.50
Avenel|914|40.58,-74.29
Manaquiri|135|-3.43,-60.46
Ting Kau|840|22.37,114.08
Maféré|1433|5.42,-3.03
Varam|369|11.90,75.41
Ryl’sk|650|51.57,34.68
East Setauket|31|40.94,-73.10
San Fernando de Monte Cristi|2683|19.85,-71.65
Vila Real|2667|41.30,-7.74
Nong Kung Si|2016|16.65,103.30
Londuimbali|509|-12.24,15.32
Parvomay|825|42.10,25.22
Kalodzishchy|1420|53.94,27.78
Vanier|103|45.44,-75.66
Tadó|1448|5.26,-76.56
Duayaw-Nkwanta|2283|7.17,-2.10
Bechem|2283|7.09,-2.02
Nīkshahr|542|26.23,60.21
Banlung|2621|13.74,106.99
Sadabe|237|-18.63,47.70
Ambohitrolomahitsy|237|-18.70,47.68
Amboanjo|2139|-22.00,47.85
Kudepsta|357|43.50,39.89
Nevel’sk|1167|46.68,141.86
Scarborough|2684|11.18,-60.74
Kasanda|185|0.56,31.80
Yangirabot|1371|40.03,65.96
Bến Thủy|398|18.65,105.70
Zvečan|1580|42.91,20.84
Ongallur-I|369|10.80,76.22
Trung Phụng|34|21.00,105.83
Pamiers|582|43.12,1.61
Kaset Sombun|1974|16.28,101.95
Púchov|1977|49.12,18.33
Goodlettsville|441|36.32,-86.71
Montereau-Fault-Yonne|141|48.38,2.95
San Diego|2236|9.90,-84.00
Hilvan|649|37.59,38.96
Fayetteville|584|33.45,-84.45
Stekene|563|51.21,4.04
Itajobi|14|-21.32,-49.05
Westbury|30|51.26,-2.19
Chuk Yuen North Estate|675|22.35,114.19
Miyazu|222|35.54,135.20
Bicholim|1607|15.59,73.95
Ermenek|1245|36.64,32.89
Colchester|2194|44.54,-73.15
Horsham|53|-36.71,142.20
Hukumpeta|177|16.99,81.80
Piatã|111|-13.15,-41.77
Eutin|995|54.14,10.61
Altoona|1115|41.64,-93.46
Mabubas|468|-8.52,13.69
Piñas|898|-3.68,-79.68
Terrell|131|32.74,-96.28
Ubrique|444|36.68,-5.45
Guisborough|30|54.53,-1.06
Coronda|337|-31.97,-60.92
Arai|396|34.68,137.57
Tapiramutá|111|-11.85,-40.79
Saint-Joseph|1687|14.67,-61.04
Ayer Itam|1065|5.40,100.28
Palaú|421|27.89,-101.42
Denderleeuw|563|50.89,4.08
Tulle|963|45.27,1.77
Bārah|726|13.70,30.37
L'Isle-sur-la-Sorgue|362|43.92,5.05
El Quisco|811|-33.40,-71.69
San Antonio Oeste|1647|-40.73,-64.95
Bacabeira|343|-2.97,-44.32
Valvachatottam|64|8.28,77.26
Wath upon Dearne|30|53.50,-1.35
Bijaipur|148|26.05,77.37
Sestri Levante|519|44.27,9.40
Este|978|45.22,11.66
Serafina Corrêa|217|-28.71,-51.94
Dukku|535|10.82,10.77
Bhan|17|26.56,67.72
Artesia|79|33.87,-118.08
Svilengrad|1910|41.77,26.20
Iwai|23|35.75,139.23
Garhshankar|191|31.22,76.14
Torremaggiore|854|41.69,15.29
Žiar nad Hronom|1807|48.59,18.85
South Ogden|1107|41.19,-111.97
Dzuunmod|2685|47.71,106.95
Zuunmod|2685|47.71,106.95
Kushk|524|33.30,61.95
Dirba|191|30.07,76.00
Huwei|1|29.91,107.64
Bage'awati|75|38.49,77.54
Octeville|1210|49.63,-1.64
Realeza|156|-25.77,-53.53
Katerynivka|716|48.56,39.18
Isernia|2100|41.60,14.23
Kavalerovo|502|44.27,135.05
Mostyska|325|49.79,23.15
Rānpur|45|22.35,71.71
Mula|621|38.04,-1.49
Frinton-on-Sea|30|51.83,1.24
Dukli|712|23.80,91.30
Medvedovskaya|357|45.45,39.02
Manjhanpur|102|25.53,81.38
Bato|1203|13.35,123.37
Carmópolis|455|-10.65,-36.99
Guajará|135|-7.55,-72.58
La Sierpe|1464|21.77,-79.27
Bermeo|790|43.42,-2.72
Puerto Aysén|2148|-45.40,-72.69
Wang Tau Hom|690|22.34,114.19
Mihona|148|26.28,78.98
Palmela|1520|38.57,-8.90
Gothara|94|28.07,75.82
Tezoyuca|189|19.59,-98.91
Novouzensk|374|50.46,48.14
Sint-Oedenrode|1038|51.57,5.46
Teboulbou|1568|33.85,10.11
Tibau do Sul|358|-6.19,-35.09
Long’e|67|25.81,109.21
Buulobarde|2012|3.85,45.57
Muttenz|2620|47.52,7.65
Dalain Hob|85|41.97,101.06
Katsuura|327|35.15,140.32
Jattial|11|33.88,72.44
Terra Rica|156|-22.73,-52.62
Barbastro|443|42.04,0.13
Mākum|334|27.49,95.44
Okromodou|729|5.35,-5.68
Shenzhenwan|2686|22.49,113.94
La Vista|606|41.18,-96.03
Tassin-la-Demi-Lune|572|45.75,4.79
Kamenz|530|51.27,14.09
Kalghatgi|33|15.18,74.97
Gemerek|968|39.18,36.07
Malampaka|972|-3.13,33.53
Governador Celso Ramos|456|-27.31,-48.56
Glace Bay|622|46.20,-59.96
Trzcianka|559|53.04,16.46
Tobré|2028|10.19,2.13
Samobor|2393|45.80,15.72
Bad Reichenhall|213|47.73,12.88
Owase|869|34.07,136.20
Bodmin|30|50.47,-4.72
Zarumilla|1637|-3.50,-80.27
Al Khabrā’|415|26.07,43.62
Hanover|466|42.11,-70.81
Tanakpur|571|29.07,80.11
Eruvatti|369|11.81,75.53
Merta Road|94|26.72,73.92
Piossasco|372|44.99,7.46
Zé|737|6.78,2.30
Undera|45|22.35,73.13
Lugoba|962|-6.45,38.33
Mifune|420|32.72,130.82
Tanque Verde|188|32.25,-110.74
San Miniato|756|43.68,10.85
Hînceşti|2687|46.83,28.59
Qalansuwa|947|32.28,34.98
Glenvar Heights|322|25.71,-80.33
Altınova|1033|39.22,26.79
Pridonskoy|306|51.68,39.07
Krasnoobsk|192|54.92,82.99
Tupungato|1521|-33.37,-69.15
Khed|13|17.72,73.40
Eğirdir|1257|37.87,30.85
Ga-Malakhe|87|-30.81,30.33
Torrox|444|36.76,-3.95
Ngara|1369|-2.51,30.66
São João do Soter|343|-5.11,-43.81
Xiangshui|1|30.66,108.19
Hayling Island|30|50.78,-0.97
Caldes de Montbui|182|41.63,2.17
Pendleton|467|45.67,-118.79
Dorchester|30|50.72,-2.43
Pozo Almonte|1165|-20.26,-69.79
Sultanpur|191|31.21,75.20
Kutiyāna|45|21.62,69.98
Centerville|1107|40.92,-111.87
Đakovo|1795|45.31,18.41
San Jorge|337|-31.90,-61.86
Boa Vista do Tupim|111|-12.66,-40.61
Bonny|142|4.45,7.17
Fafe|1187|41.45,-8.17
Požega|2688|45.34,17.69
Ahor|94|25.37,72.78
Monkey Bay|353|-14.08,34.92
Brzesko|385|49.97,20.61
Sirālkoppa|33|14.38,75.25
Cariamanga|932|-4.33,-79.56
Ra-ngae|2126|6.30,101.73
Bakhmach|912|51.18,32.83
Winburg|539|-28.52,27.01
Dour|1160|50.40,3.78
Malhada|111|-14.34,-43.77
Sant Celoni|182|41.69,2.49
Sithurajapuram|64|9.42,77.79
Colwood|459|48.43,-123.49
Zhouxi|67|26.48,107.92
Gilching|213|48.11,11.29
Menzelinsk|261|55.73,53.10
Marche-en-Famenne|1160|50.23,5.34
Sibanicú|789|21.24,-77.53
Linnei|35|23.76,120.62
La Libertad|1482|13.49,-89.32
Nova Ipixuna|215|-4.92,-49.08
Bad Arolsen|469|51.38,9.01
Destelbergen|563|51.06,3.80
Janeng|2011|-25.42,25.55
Sayville|31|40.74,-73.08
Vandalūr|64|12.89,80.08
Frederikssund|285|55.84,12.07
Braunstone|30|52.62,-1.18
Bayındır|100|38.22,27.65
Moreh|926|24.25,94.30
Clarksdale|1332|34.20,-90.57
Springfield|914|40.70,-74.33
Eltville|469|50.03,8.12
Stockach|497|47.85,9.01
Chelamartam|369|10.14,76.46
Pak Tin Estate|666|22.34,114.17
Balaguer|182|41.79,0.81
Challapalle|177|16.12,80.93
Bang Rakam|1933|16.76,100.12
Cafayate|573|-26.07,-65.98
Sabana Grande de Boyá|2574|18.94,-69.79
Devizes|30|51.35,-1.99
Konārka|267|19.89,86.10
La Magdalena Tlaltelulco|1723|19.28,-98.20
Northallerton|30|54.34,-1.43
Bua Yai|1467|15.59,102.43
Boden|1781|65.83,21.69
Macatuba|14|-22.50,-48.71
Gandevi|45|20.81,73.00
Fairview Heights|113|38.59,-89.99
Norwalk|346|41.24,-82.62
Tiwi|1203|13.46,123.68
Tuchkovo|1027|55.60,36.47
Sawang Daen Din|1789|17.48,103.46
Bouguenais|832|47.18,-1.62
San Carlos Park|322|26.47,-81.80
Āchāripallam Vāniyakudi|64|8.17,77.38
Mwandiga|1030|-4.83,29.66
Peralassery|369|11.83,75.48
Salinas de Hidalgo|428|22.63,-101.71
Obrenovac|253|44.65,20.20
Dongjiang|72|33.38,104.95
Saint Ives|30|52.33,-0.08
Bara Uchāna|232|29.47,76.18
Awendo|1835|-0.91,34.53
Awendo|2162|-0.50,34.40
Lede|563|50.97,3.99
Liang|2375|4.68,114.50
Saoula|126|36.70,3.02
Tin Wan|1315|22.25,114.15
Yecapixtla|805|18.88,-98.86
Kāmākhyānagar|267|20.93,85.54
Arkalgūd|33|12.76,76.06
Concord|466|42.46,-71.35
Nanaku|882|40.40,141.27
Longfield|30|51.40,0.30
Budhni|148|22.79,77.68
Danilov|499|58.19,40.17
Springfield|441|36.51,-86.89
Zeramedine|1658|35.58,10.73
Oshmyany|759|54.42,25.94
Villanueva de la Cañada|89|40.45,-4.00
Pinarāyi|369|11.80,75.48
Qormi|2367|35.88,14.47
New Milford|914|40.94,-74.02
Zhuzilin|4|22.54,114.02
Pailitas|601|8.96,-73.62
Savigliano|372|44.65,7.66
Vasil’yevo|261|55.83,48.72
Busolwe|1563|0.85,33.93
Nyamunuka|1090|-0.83,30.09
Druzhba|1368|41.22,61.31
Ehen Hudag|85|39.21,101.67
Nyon|1401|46.38,6.24
North Attleborough Center|466|41.97,-71.32
Santo Antônio do Leverger|495|-15.87,-56.08
Kukmor|261|56.19,50.89
Country Club Hills|113|41.57,-87.72
Wang Tau Hom Estate|675|22.34,114.19
Ma'rib|2689|15.46,45.33
Mocha|339|13.32,43.25
Jędrzejów|1190|50.64,20.30
Sierre|2319|46.29,7.54
Baitu|1|30.60,108.81
Verneuil-sur-Seine|141|48.97,1.96
Verrières-le-Buisson|141|48.75,2.27
Pāchchal|64|12.51,78.56
Navalpattu|64|10.75,78.78
Lemont|113|41.67,-88.00
Sartell|697|45.62,-94.21
São Paulo do Potengi|358|-5.89,-35.76
Goth Radhan|17|27.20,67.95
Bo Phloi|1767|14.33,99.51
Schneeberg|530|50.59,12.64
Vathirairuppu|64|9.64,77.64
Diepholz|580|52.61,8.37
Dyersburg|441|36.03,-89.39
Achkhoy-Martan|883|43.19,45.28
Solothurn|2640|47.21,7.54
Bāwal|232|28.07,76.58
Defiance|346|41.28,-84.36
Shuangjiang|67|25.97,108.92
Akkol’|1344|53.30,69.60
El Harhoura|186|33.94,-6.93
Belyy Yar|877|61.26,73.24
Beltsville|517|39.03,-76.91
Hanumana|148|24.78,82.10
Vatomandry|795|-19.33,48.98
Holzkirchen|213|47.88,11.70
Urziceni|2207|44.72,26.63
Porathissery|369|10.38,76.20
Kwun Tong|2029|22.31,114.22
Thaba-Tseka|2690|-29.52,28.61
Amaliáda|1273|37.80,21.35
Plavsk|609|53.71,37.29
Sainte-Catherine|173|45.40,-73.58
Floreşti|2691|47.89,28.29
Vallam|64|10.72,79.06
Santa Maria|165|6.55,125.47
Adelfia|854|41.00,16.87
Young|2454|-32.70,-57.63
Fudong|48|23.12,100.00
Lixin|72|34.91,105.08
Āmta|65|22.58,88.01
Serinyol|714|36.36,36.21
Centralia|399|46.72,-122.95
Pontivy|1061|48.07,-2.97
Zaragoza|180|19.77,-97.56
Caledon|61|-34.23,19.43
Pitimbu|383|-7.47,-34.81
Chalmette|760|29.94,-89.97
Vāda|13|19.65,73.15
Puerto Deseado|1645|-47.75,-65.90
Kadod|45|21.22,73.22
La Providencia Siglo XXI|981|20.06,-98.72
Shorewood|113|41.52,-88.20
Wādī 'Utbah|2388|26.10,13.56
Baia Sprie|1572|47.66,23.69
Ferndale|517|39.18,-76.64
Valavanur|64|11.92,79.58
Khapat|45|21.65,69.61
Mount Vernon|346|40.39,-82.49
Água Clara|351|-20.45,-52.88
Lillerød|285|55.87,12.35
Bābai|148|22.70,77.93
Le Vésinet|141|48.89,2.13
Rochford|30|51.58,0.71
High Blantyre|489|55.78,-4.10
Zhaoxing|67|25.91,109.18
Plumstead|30|51.48,0.08
Segev Shalom|1057|31.20,34.84
Barra de Santo Antônio|311|-9.40,-35.51
Mizdah|2287|31.45,12.99
Greenfield Park|173|45.49,-73.46
Korgan|1055|40.82,37.35
Bousso|2616|10.48,16.71
Andada|45|21.66,73.02
Westchester|113|41.85,-87.88
Shimobuchi|755|34.39,135.79
Bluffton|1379|32.24,-80.86
Beri Khās|232|28.70,76.58
Chelak|510|39.92,66.86
Boguszów-Gorce|449|50.76,16.20
Sallanches|572|45.94,6.63
Moussadou|1066|8.77,-8.62
Dera Māndi|18|28.44,77.18
Laoang|977|12.57,125.01
Tifton|584|31.45,-83.51
Cobham|30|51.33,-0.41
Bytów|605|54.17,17.49
Auburn|466|42.19,-71.84
Linhe|40|38.32,106.37
Gryfice|720|53.92,15.20
Cham|2386|47.18,8.46
Przasnysz|178|53.02,20.88
Bad Langensalza|1099|51.11,10.65
Vári|457|37.83,23.80
Marienberg|530|50.65,13.16
Hale|30|53.38,-2.33
Ellinikó|457|37.89,23.74
Mungaa|1050|-4.97,34.88
Chanaje|13|18.86,72.95
Nipomo|79|35.04,-120.48
Media Luna|1189|20.14,-77.44
Laurel|644|37.64,-77.51
Abreus|1206|22.28,-80.57
Cabeceiras de Basto|1187|41.51,-7.99
Bản Na Hỷ|398|19.56,104.53
Sāmbūrvadakara|64|9.00,77.39
Qaşr Khiyār|246|32.70,13.85
Cucuyagua|1918|14.65,-88.87
Melegnano|235|45.36,9.32
Montivilliers|1210|49.55,0.19
Isogo|81|35.41,139.62
Lakinsk|770|56.02,39.95
Saint Pierre|2692|-20.22,57.53
Nowogard|720|53.67,15.12
San Felipe|160|31.03,-114.84
Taylor|131|30.57,-97.41
Penrith|30|54.67,-2.76
Thorapadi|64|12.89,79.12
Ozumba de Alzate|189|19.04,-98.80
Atalaya|831|-10.73,-73.76
Pacho|465|5.13,-74.16
North Decatur|584|33.79,-84.31
Türkmengala|1275|37.42,62.34
Vilshofen|213|48.63,13.19
Tōbetsu|154|43.22,141.52
Brixham|30|50.39,-3.52
Morganton|347|35.75,-81.68
Kam Ying|596|22.42,114.24
Karingal|64|8.24,77.24
Santa Rosa Treinta|805|18.70,-99.18
Nal Khera|148|23.84,76.24
Arcore|235|45.63,9.32
Danville|490|37.65,-84.77
Az Zuwāydah|700|31.44,34.38
Heidenau|530|50.97,13.87
Buckingham|173|45.59,-75.42
Piriyāpatna|33|12.33,76.10
Merelbeke|563|50.99,3.75
Touagui|729|5.43,-6.56
Domont|141|49.03,2.33
Los Reyes de Juárez|180|18.95,-97.80
Bobingen|213|48.27,10.83
Nohsa|183|25.57,85.06
Jask|777|25.65,57.78
Puerto López|837|4.10,-72.96
São Vicente Férrer|187|-7.59,-35.49
Nambingué|655|10.05,-5.34
Orta Nova|854|41.33,15.71
Poronaysk|1167|49.22,143.09
Phaphūnd|102|26.60,79.46
Shpola|949|49.01,31.39
Mulanje|353|-16.03,35.50
Kampung Teluk Kemang|750|2.46,101.86
Sarangpore|45|21.64,73.05
Nabunturan|165|7.61,125.97
Alvarães|135|-3.22,-64.80
Babrāla|102|28.26,78.41
Denville|914|40.89,-74.48
Barrington|1195|41.74,-71.31
Ilanskiy|299|56.24,96.07
Ushibukamachi|420|32.20,130.02
Diourouzon|1025|6.89,-7.52
Vīrnūr|64|11.84,77.85
Washington|113|40.70,-89.41
Kumla|1320|59.13,15.14
Losheim|1217|49.51,6.75
Phoenixville|198|40.13,-75.51
Mercedes|131|26.15,-97.91
Ajaigarh|148|24.90,80.26
Center Point|1110|33.65,-86.68
Cafelândia|14|-21.80,-49.61
San Lorenzo|728|1.50,-77.22
Camoapa|2413|12.38,-85.51
Islamgarh|426|33.19,73.84
Baihar|148|22.10,80.55
Navarro|514|-35.01,-59.28
Malīhābād|102|26.92,80.71
Péruwelz|1160|50.51,3.59
Araçagi|383|-6.85,-35.38
Scordia|471|37.30,14.84
Lemay|616|38.53,-90.28
Mangueirinha|156|-25.94,-52.18
Jhūsi|102|25.44,81.91
Gennep|1492|51.70,5.97
Ürgüp|1796|38.63,34.91
Fartura|14|-23.39,-49.51
Wassenberg|317|51.10,6.15
Natiaboani|1820|11.70,0.51
Wolcott|1357|41.60,-72.99
Itapiranga|456|-27.17,-53.71
Trajpar|45|22.82,70.87
Suchiapa|503|16.62,-93.10
Blanquefort|963|44.91,-0.64
Vammala|974|61.33,22.90
Norcross|584|33.94,-84.21
Salitre|122|-7.28,-40.46
Fortim|122|-4.45,-37.80
Troutdale|467|45.54,-122.39
Maardu|724|59.47,24.98
Santa Clara del Mar|514|-37.83,-57.51
Pudusseri|369|10.76,76.79
Gubin|1519|51.95,14.73
Oak Grove|467|45.42,-122.64
San Tin|596|22.37,114.18
Sun Tin Wai|596|22.37,114.19
Anáhuac|288|27.24,-100.13
North Valley Stream|31|40.69,-73.70
Añisoc|2693|1.87,10.77
Sacile|1140|45.95,12.50
Aimogasta|1232|-28.56,-66.81
Whickham|30|54.95,-1.68
Pattamadai|64|8.67,77.58
Colle di Val d'Elsa|756|43.42,11.13
Cuncolim|1607|15.18,73.99
Yajalón|503|17.17,-92.33
Gadouan|682|6.66,-6.17
Mittweida|530|50.99,12.98
Bode Saadu|302|8.94,4.78
Roxas|1274|17.12,121.62
Balezino|472|57.98,53.01
Minamichita|129|34.68,137.01
Easton|517|38.77,-76.08
Thap Than|2548|15.46,99.89
Kranzadougou|1025|6.48,-7.20
Pathalgaon|315|22.56,83.46
Rijau|676|11.10,5.26
Baliguda|267|20.20,83.91
Āsind|94|25.73,74.33
Easthampton|466|42.27,-72.67
Saffron Walden|30|52.02,0.24
Osimo|1688|43.49,13.48
Ifanadiana|2269|-21.30,47.63
Bothell West|399|47.81,-122.24
Al Baţţālīyah|259|25.43,49.63
Changlong|1|30.31,107.41
Swift Current|959|50.28,-107.80
Vāghodia|45|22.31,73.40
Getúlio Vargas|217|-27.89,-52.23
Venezuela|1381|21.74,-78.79
Nauen|1212|52.61,12.87
Kanungu|1090|-0.96,29.79
Gombe|185|0.20,32.09
Kiryandongo Refugee Camp|1090|1.94,32.17
Yanqul|1286|23.59,56.54
Alpignano|372|45.09,7.52
Kashin|684|57.36,37.61
Tahlequah|446|35.92,-94.97
Yujing|35|23.12,120.46
Sudak|808|44.85,34.97
Hazel Park|475|42.46,-83.10
Cardedeu|182|41.64,2.36
Ario de Rosales|416|19.21,-101.71
San Juan Bautista|2694|-26.67,-57.14
Muhe|72|35.02,106.13
Sigmaringen|497|48.09,9.23
Douglas|188|31.34,-109.55
Opelousas|760|30.53,-92.08
Douarnenez|1061|48.10,-4.33
Rypin|821|53.07,19.41
Bang Ban|2071|14.37,100.49
Elmalı|240|36.74,29.92
Huai Yot|1885|7.79,99.63
Nazareth|64|8.56,77.97
Grafton|466|42.21,-71.69
Samurou|926|24.70,93.90
Sandalfoot Cove|322|26.34,-80.19
Peqin|1614|41.05,19.75
Edmundston|1709|47.37,-68.33
Madhuban|712|23.78,91.29
Bergschenhoek|364|51.99,4.50
Brenham|131|30.17,-96.40
Tessenderlo|563|51.07,5.09
Īlkhchī|230|37.94,45.98
Porto Empedocle|471|37.29,13.52
Pelileo|735|-1.33,-78.55
Cacahoatán|503|14.99,-92.17
Popovo|2316|43.35,26.23
Roseau|2695|15.30,-61.39
Suzzara|235|44.99,10.74
San Felice A Cancello|349|41.02,14.49
Severo-Zadonsk|609|54.03,38.40
Hille|317|52.33,8.75
Tadaoka-higashi|107|34.49,135.40
Tanauan|977|11.11,125.02
Opa-locka|322|25.90,-80.25
Shintomi|710|32.06,131.49
Beaver Dam|534|43.46,-88.84
Coalinga|79|36.14,-120.36
Stockelsdorf|995|53.89,10.65
Nochistlán de Mejía|1264|21.36,-102.85
Seymour|1357|41.40,-73.08
Arfa Moussaïa|1537|10.77,-11.37
Lālpettai|64|11.30,79.56
Plácido de Castro|687|-10.34,-67.19
Kiminini|1292|0.89,34.92
Bagh|11|31.19,72.35
Sālūmbar|94|24.14,74.04
Kumagunnam|1471|13.15,10.63
Savanna-la-Mar|2696|18.22,-78.13
Biggleswade|30|52.09,-0.26
Medvezh’yegorsk|921|62.91,34.46
Xigaoshan|72|33.73,105.39
Malahide|318|53.45,-6.15
Coaraci|111|-14.64,-39.55
Bad Säckingen|497|47.55,7.95
Guane|1204|22.20,-84.09
’Aïn el Berd|1124|35.36,-0.51
Konstancin-Jeziorna|178|52.09,21.12
Bareggio|235|45.48,9.00
Belém|579|38.70,-9.19
Santa María|1311|-26.69,-66.05
As Sallūm|1242|31.55,25.16
Osny|141|49.07,2.06
Sonkach|148|22.97,76.35
Herve|1160|50.64,5.79
Filingué|2218|14.35,3.32
Aconibe|2693|1.30,10.94
Hohenstein-Ernstthal|530|50.80,12.71
Bovisio-Masciago|235|45.61,9.15
Hitoto|626|36.99,136.90
Lidzbark Warmiński|1267|54.13,20.58
Stockerau|2084|48.38,16.22
Eilenburg|530|51.46,12.63
Tàrrega|182|41.65,1.14
Resen|2697|41.09,21.01
Cabayangan|165|7.41,125.73
Roseto degli Abruzzi|1511|42.67,14.01
Madarounfa|762|13.31,7.16
Jenison|475|42.91,-85.79
Cohoes|31|42.77,-73.70
Saluzzo|372|44.65,7.49
Koppies|539|-27.24,27.57
Ceglie Messapica|854|40.65,17.52
Le Pecq|141|48.89,2.10
Manzanares|662|5.25,-75.15
Segbwema|987|7.99,-10.95
Bonito|215|-1.36,-47.31
Zhongling|1|28.30,108.96
Ijoko|422|6.74,3.26
Anak Bukit|552|6.18,100.38
Swansea|466|41.75,-71.19
Hidalgo|288|25.97,-100.45
Herzele|563|50.89,3.89
Guérande|832|47.33,-2.43
Donna|131|26.17,-98.05
Illertissen|213|48.22,10.10
Jāmbai|64|11.47,77.64
Mucur|1343|39.06,34.38
Vienna|644|38.90,-77.27
Pinewood|322|25.87,-80.22
Jiangjia|1|29.39,106.82
San Estanislao|344|10.40,-75.15
L'Ancienne-Lorette|173|46.79,-71.35
Vallensbæk|285|55.62,12.39
Cổ Lóa|34|21.12,105.87
Lansdale|198|40.24,-75.28
Maranhãozinho|343|-2.24,-45.86
Blanchardstown|318|53.39,-6.38
San Francisco Tlalcilalcalpan|189|19.29,-99.77
Vostryakovo|1027|55.40,37.81
Nyamuswa|1218|-1.90,34.02
Guadalupe Victoria|578|24.45,-104.12
Langru|75|36.89,79.62
Kōtekāra|33|12.79,74.87
Tolentino|1688|43.21,13.29
Sekimachi-minami|23|35.72,139.58
Cowley|30|51.73,-1.21
Harringay|30|51.58,-0.10
Desa Parkcity|223|3.19,101.63
Floirac|963|44.83,-0.53
Chāndāmeta|148|22.19,78.73
Tafresh|590|34.69,50.02
Eibergen|1238|52.10,6.65
Seka|2698|17.93,103.96
Turgutreis|1664|37.02,27.27
Zvenyhorodka|949|49.08,30.96
Sevierville|441|35.87,-83.56
Saint Peter Port|2699|49.46,-2.54
Chickasha|446|35.05,-97.94
Kiphire|1413|25.87,94.79
Kingsland|584|30.80,-81.69
Bobangui|2555|4.05,18.12
Bánovce nad Bebravou|1977|48.72,18.26
Khātra|65|22.98,86.85
Uthal|201|25.81,66.62
Phum Ânlŭng Vĭl|1512|13.08,103.24
Novoukrayinka|1095|48.32,31.52
Gunzenhausen|213|49.12,10.76
Albignasego|978|45.35,11.87
Uvalde|131|29.21,-99.79
Snuol|1911|12.07,106.42
Enfield Lock|30|51.67,-0.03
El Crucero|330|11.99,-86.31
Hillcrest Heights|517|38.83,-76.96
Hilchenbach|317|51.00,8.11
Xangri-lá|217|-29.80,-50.04
Yuxi|1|30.32,105.78
Gorāya|191|31.12,75.77
Stuart|322|27.20,-80.25
Ersheng|1|29.47,106.77
La Esperanza|1225|14.87,-91.56
Bogatynia|449|50.91,14.96
Loma Plata|2601|-22.38,-59.84
Sundakkāmpālaiyam|64|10.57,77.21
Hondarribia|790|43.37,-1.80
Petitgoa I|729|6.12,-6.71
Tasbuget|774|44.77,65.55
Wadern|1217|49.54,6.89
Fairhaven|466|41.64,-70.90
Avon|360|39.76,-86.40
Tita|1302|11.92,-2.52
Clevelândia|156|-26.40,-52.35
La Maná|1136|-0.94,-79.23
Lukut|750|2.57,101.83
Tostado|337|-29.23,-61.77
Zachary|760|30.65,-91.16
Morretes|156|-25.48,-48.83
Wendelstein|213|49.35,11.15
Kochenëvo|192|55.01,82.21
Red Wing|697|44.56,-92.53
Bohnice|282|50.13,14.42
Hofgeismar|469|51.50,9.38
San Antonio Acahualco|189|19.28,-99.77
Lapai|676|9.04,6.57
Piancó|383|-7.20,-37.93
Proletar|934|40.17,69.50
Santa Lucía|1856|-34.45,-56.39
Sikeston|616|36.88,-89.59
Jasaan|419|8.65,124.76
Sindkhed Raja|13|19.95,76.13
Camaná|278|-16.62,-72.71
Łapy|884|52.99,22.88
Gargždai|1258|55.71,21.39
Susner|148|23.95,76.09
Pupiales|728|0.87,-77.64
Erba|235|45.81,9.23
Bethpage|31|40.74,-73.48
Toyota|882|40.75,141.25
Bilohirsk|808|45.06,34.60
Erenhot|85|43.65,111.98
Neópolis|455|-10.32,-36.58
Boshrūyeh|1173|33.87,57.43
Kindi|1302|12.44,-2.03
Zafra|1345|38.43,-6.42
Namponkoré|1820|11.74,1.78
Sam Shing|587|22.38,113.98
Concord|616|38.52,-90.36
Burgdorf|1494|47.06,7.63
Andes|147|5.66,-75.88
Königslutter am Elm|580|52.25,10.82
Flowing Wells|188|32.29,-111.01
‘Ewa Beach|780|21.32,-158.01
Sertanópolis|156|-23.06,-51.04
Kuoshi'airike|75|38.62,77.28
Cajari|343|-3.32,-45.01
Bharwāri|102|25.56,81.49
Petersberg|469|50.56,9.71
Bad Salzungen|1099|50.81,10.24
Burutu|348|5.35,5.51
Bridgeview|113|41.75,-87.80
Fairview Park|346|41.44,-81.86
Ilinden|2700|41.99,21.58
Laguna Woods|79|33.61,-117.73
Aveiro|215|-3.61,-55.33
Chendrappini|369|10.36,76.13
Yemva|1015|62.59,50.86
Ibitiara|111|-12.65,-42.22
Rāni Khera|18|28.71,77.03
Midar|556|34.94,-3.53
Tønder|1224|54.93,8.87
Aabenraa|1224|55.04,9.42
Bituruna|156|-26.16,-51.55
Wu'erqi|75|37.32,79.56
Bhainsdehi|148|21.64,77.63
Bukomero|185|0.70,32.03
Mount Clemens|475|42.60,-82.88
Cañon City|425|38.44,-105.24
Saint Michael|697|45.21,-93.66
South River|914|40.45,-74.39
Dajabón|2701|19.55,-71.71
Kankauli|13|16.27,73.71
Fort Thomas|490|39.08,-84.45
Tlaltenango de Sánchez Román|1264|21.78,-103.30
Nampundwe|899|-15.51,27.92
Santa Margarida|110|-20.38,-42.25
Seeheim-Jugenheim|469|49.77,8.65
Zvenigorod|1027|55.73,36.86
Kampung Tanjung Karang|380|3.42,101.18
Alcañiz|443|41.05,-0.13
Klosterneuburg|2084|48.31,16.33
Poço Fundo|110|-21.78,-45.97
Jutou|72|34.82,105.03
Faxinal|156|-24.00,-51.32
Gokavaram|177|17.26,81.85
Sunset|322|25.71,-80.35
Nova Resende|110|-21.13,-46.42
Padampur|267|21.00,83.06
Prospect Heights|113|42.10,-87.94
Bou Hadjar|1890|36.50,8.11
Curti|1607|15.42,74.02
Loxstedt|580|53.47,8.65
Kirchhain|469|50.83,8.93
San Ignacio de Sabaneta|2702|19.48,-71.34
Las Cabezas de San Juan|444|36.98,-5.94
Nambiyūr|64|11.36,77.32
Griffith|360|41.53,-87.42
Caridade|122|-4.23,-39.19
Lochapada|267|19.33,84.80
Caronno Pertusella|235|45.60,9.05
Estelle|760|29.85,-90.11
Sulzbach|1217|49.30,7.06
Namysłów|1458|51.08,17.72
Feira|1756|40.93,-8.54
Butiama|1218|-1.77,33.97
Fazakerley|30|53.46,-2.93
Kishapu|645|-3.62,33.87
Aki|817|33.50,133.90
Schofield Barracks|780|21.50,-158.07
Hückeswagen|317|51.15,7.34
Las Gabias|444|37.14,-3.67
Búzi|442|-19.86,34.47
Kamuhanda / Ruyenzi|1703|-1.97,29.98
Tianjia|1|30.09,105.86
Forssa|1867|60.81,23.62
Bargūr|64|12.54,78.36
Bon Air|644|37.52,-77.56
Saint-Cyr-l'École|141|48.80,2.07
Yabase|1197|35.50,133.68
Xiaojia|1|30.29,106.47
Ripon|30|54.14,-1.53
Dharampuri|148|22.15,75.34
Matsushima|298|38.37,141.06
Curundú|703|8.97,-79.55
Kaleke Mandi|11|31.98,73.60
Shopian|229|33.72,74.83
Oconomowoc|534|43.11,-88.50
Taree|51|-31.91,152.45
Ryōtsu-minato|393|38.08,138.44
Hough|346|41.51,-81.64
Vero Beach|322|27.64,-80.40
Mūllānpur|191|30.85,75.66
Moi‘s Bridge|615|0.87,35.12
Jussara|111|-11.04,-41.97
Ūttukuli|64|10.65,76.98
San Pedro Carchá|1120|15.48,-90.31
Kandāri|13|21.06,75.81
Demerval Lobão|363|-5.36,-42.68
Ghedi|235|45.40,10.28
Khada|102|27.18,83.88
Bocşa|1754|45.37,21.71
Central|111|-11.14,-42.11
Großostheim|213|49.92,9.08
Tapejara|156|-23.73,-52.87
Radviliskis|1623|55.82,23.53
Yorkton|959|51.22,-102.47
Nyangao|1651|-10.33,39.28
Andé|1433|6.78,-4.09
Kirchlengern|317|52.20,8.63
Kargil|2265|34.56,76.13
Jasidih|238|24.51,86.65
Nzianouan|1405|6.01,-4.82
Xinhua|48|24.75,98.48
Lice|166|38.46,40.64
Mazkeret Batya|947|31.85,34.85
Federal|1007|-30.96,-58.78
Kupino|192|54.37,77.31
Zhushan|1|30.73,108.27
Toukountouna|2028|10.50,1.37
Guardamar del Segura|382|38.09,-0.66
Jataúba|187|-7.99,-36.50
Sananduva|217|-27.95,-51.81
Shuzenji|396|34.97,138.92
Kot Khaira|11|31.19,72.25
Kotapārh|315|19.14,82.33
Zandvoort|418|52.37,4.53
Sunnyside|399|46.32,-120.01
Lebanon|467|44.54,-122.91
Hünfeld|469|50.68,9.77
Laxou|930|48.68,6.15
Ishinari|1048|33.36,130.40
Bayshore Gardens|322|27.43,-82.59
Gbolouville|1405|5.79,-4.66
Weilerswist|317|50.75,6.85
Alto Paraíso|546|-9.72,-63.31
Belpasso|471|37.59,14.98
Tamuín|428|22.01,-98.78
Pantai Remis|410|4.46,100.63
Fontenay-le-Comte|832|46.47,-0.81
Wong Chuk Hang|1315|22.24,114.17
Tingi|904|-11.30,35.03
Nova Olímpia|495|-14.80,-57.29
Loboc|333|9.64,124.03
Streetsboro|346|41.24,-81.35
Lutes Mountain|1709|46.15,-64.91
Johi|17|26.69,67.61
Calhoun|584|34.50,-84.95
Chākuliā|238|22.48,86.72
Morton|113|40.61,-89.46
Labaro|130|41.99,12.48
Lędziny|901|50.14,19.13
Menomonie|534|44.88,-91.92
Longxi|1|31.30,109.64
Atsabe|2703|-8.93,125.40
Gwarzo|59|11.92,7.93
Hartley|30|51.39,0.30
La Algaba|444|37.46,-6.01
Shāhgarh|148|24.31,79.12
Maubara|2628|-8.61,125.21
Moroto|1237|2.53,34.67
Lyantonde|185|-0.40,31.16
Kyarusozi|1090|0.78,30.53
Wang Nam Yen|2416|13.50,102.18
Truckee|79|39.33,-120.18
Bayota|927|6.46,-5.95
Fremont|346|41.35,-83.12
Bykhov|776|53.52,30.23
Al Munayzilah|259|25.38,49.67
Kadamakudi|369|10.06,76.25
Lázaro Cárdenas|160|30.53,-115.93
Buckhall|644|38.73,-77.43
Gainesville|131|33.63,-97.13
Kloten|694|47.45,8.58
Yaiza|739|28.96,-13.77
Annāmalainagar|64|11.40,79.73
São Francisco do Guaporé|546|-12.05,-63.57
Pindaí|111|-14.49,-42.69
Āmbāsa|712|23.94,91.85
Arumanai|64|8.37,77.24
Anandpur|191|31.24,76.50
Uherský Brod|1824|49.03,17.65
Remagen|1080|50.58,7.23
Raposos|110|-19.97,-43.80
Kabo|2502|7.70,18.63
Neratovice|1854|50.26,14.52
Omalur|64|11.74,78.05
Zumarraga|977|11.64,124.84
Hatti|33|16.20,76.66
Fiorano|721|44.54,10.81
Damiao|1|29.64,106.07
Middelfart|1224|55.51,9.73
Aberdeen|399|46.98,-123.82
Puerto Santander|401|8.36,-72.41
Jifeng|72|33.66,105.66
Puchi|72|33.53,104.81
Chennimalai|64|11.16,77.60
Centro Novo do Maranhão|343|-2.14,-46.12
Brvenica|2704|41.97,20.98
Hopatcong Hills|914|40.94,-74.67
Madukkūr|64|10.48,79.40
Uliastay|2705|47.74,96.84
Momil|599|9.24,-75.67
Bahula|65|23.65,87.16
Mangla|11|31.89,72.38
Kandıra|915|41.07,30.15
Pully|1401|46.51,6.66
Ayyampettāi|64|10.90,79.18
Shizukuishi|892|39.69,140.98
Dhulikhel|226|27.62,85.54
San Martín de Pangoa|639|-11.43,-74.49
Waterville|1883|44.55,-69.63
Nūh|232|28.10,77.00
Naroli|1629|20.27,72.94
Oroville|79|39.51,-121.56
Moissy-Cramayel|141|48.63,2.60
Roosevelt|31|40.68,-73.59
Mazeras|1185|-3.96,39.55
Baeza|444|37.99,-3.47
Cumaru|187|-8.01,-35.70
Ermua|790|43.19,-2.50
Ampliación San Mateo|189|19.62,-99.15
Penonomé|2706|8.52,-80.36
San Pedro de Lloc|304|-7.43,-79.50
Ustka|605|54.58,16.86
Llanquihue|1012|-41.26,-73.01
Baiersbronn|497|48.50,8.38
Bikou|72|32.75,105.24
Thimiri|64|12.83,79.31
Ransiki|1428|-1.51,134.17
Gernika-Lumo|790|43.32,-2.68
Ellakkudi|64|10.81,78.75
Progreso|1856|-34.67,-56.22
Saran|1383|47.95,1.88
Kushimoto|745|33.47,135.78
Teopisca|503|16.54,-92.47
Teolocholco|1723|19.24,-98.19
Sparta|2031|37.07,22.43
Viveiro|887|43.66,-7.59
Stepney|30|51.52,-0.04
Montijo|1345|38.91,-6.62
Yeung Uk Tsuen|840|22.45,114.02
Minturno|130|41.26,13.75
Padang Besar|552|6.38,100.30
Pelhřimov|2081|49.43,15.22
San Mateo|1274|16.88,121.59
Kumano|869|33.90,136.12
Kitama|1392|-10.72,39.73
Seseña|1252|40.10,-3.70
Ibicuí|111|-14.84,-39.99
Rijen|1038|51.59,4.92
Palagonia|471|37.33,14.74
Laconia|1566|43.53,-71.47
Bry-sur-Marne|141|48.84,2.52
Cesson-Sévigné|1061|48.12,-1.60
Kamalganj|102|27.26,79.63
Bétou|2105|3.06,18.52
Orestiáda|2034|41.50,26.53
Yunshan|72|34.76,105.79
Vechelde|580|52.26,10.36
Leopoldshöhe|317|52.01,8.70
Bellmore|31|40.67,-73.53
Bhikangaon|148|21.87,75.96
Stara Pazova|1108|44.98,20.16
Arhavi|2460|41.35,41.30
Cotorra|599|9.04,-75.79
Boppard|1080|50.23,7.59
Surkhakhi|1283|43.19,44.90
Đại Lộc|250|15.88,108.12
Magdalena|219|20.91,-103.98
Halstenbek|995|53.63,9.84
Sa‘īdābād|41|35.67,51.19
Kalundborg|2041|55.68,11.09
Glinde|995|53.54,10.21
Mungia|790|43.35,-2.85
Beerse|563|51.32,4.85
Pantelimon|2389|44.45,26.20
Hibbing|697|47.43,-92.94
Sudley|644|38.79,-77.50
Berezan|1130|50.31,31.47
Piaçabuçu|311|-10.41,-36.43
Brak|2707|27.55,14.27
Svyatopetrivske|1130|50.38,30.32
Chunskiy|491|56.09,99.64
Qingyang|1|29.53,107.20
Neelagiri|64|10.76,79.09
Dublin|584|32.54,-82.90
Izamal|273|20.93,-89.02
Kuliouou - Kalani Iki|780|21.30,-157.75
Frischgewaagd|87|-27.39,30.95
Bassum|580|52.85,8.73
Zīr Āb|985|36.18,52.97
Kamyzyak|560|46.11,48.08
Ar Radīsīyah Qiblī|1131|24.91,32.89
Tremedal|111|-14.98,-41.41
Cattolica|721|43.96,12.74
Tocantins|110|-21.18,-43.02
Jalakandapuram|64|11.70,77.87
Mullānwāla|191|31.06,74.82
Bayt Jālā|1300|31.72,35.19
Stadt Winterthur (Kreis 1)|694|47.49,8.72
Le Pontet|362|43.96,4.86
Tukums|2708|56.97,23.16
Coos Bay|467|43.37,-124.22
Mujia|48|22.99,99.63
Thenia|1999|36.73,3.56
San Miguel De Abona|739|28.10,-16.62
Kamabi|1356|12.40,-13.42
Aurora|345|13.35,122.52
Yeang|1399|13.55,103.61
Banbridge|788|54.35,-6.28
Huarmey|853|-10.07,-78.15
Braemar Hill|2303|22.28,114.20
Neuenhagen|1212|52.53,13.69
Krasnogvardeyskoye|664|45.84,41.52
Pujilí|1136|-0.96,-78.70
Medina|197|21.15,-101.62
Shahr Sultan|11|29.58,71.02
Pandaria|315|22.22,81.41
Montbrison|572|45.61,4.07
Thiruvaiyaru|64|10.88,79.10
Al Yāmūn|1300|32.49,35.23
Faches-Thumesnil|1029|50.58,3.07
Hope Mills|347|34.97,-78.95
Iziaslav|931|50.12,26.82
Bucerías|813|20.76,-105.34
Zhongba|72|34.04,105.03
Elandakuttai|64|11.41,77.78
Shilovo|557|54.32,40.88
Katy|131|29.79,-95.82
Brunswick|584|31.15,-81.49
Dazhuang|72|34.96,105.34
Bačka Topola|1108|45.82,19.63
Kosovo Polje|544|42.66,21.10
Ít Ong|1336|21.52,104.03
San Francisco|2709|13.69,-88.10
Clarksburg|2106|39.28,-80.34
Ginosa|854|40.58,16.76
Caldera|1447|-27.07,-70.82
Brake (Unterweser)|580|53.33,8.48
Penicuik|489|55.83,-3.23
Sānwer|148|22.97,75.83
Highland Village|131|33.09,-97.05
Itirapina|14|-22.25,-47.82
Arsin|1022|40.95,39.93
Košíře|282|50.07,14.36
Svatove|716|49.41,38.16
Schrobenhausen|213|48.56,11.26
Lang Suan|2007|9.95,99.08
Ocean Acres|914|39.74,-74.28
Rahden|317|52.43,8.61
Nallavila|64|8.21,77.34
Viroflay|141|48.80,2.16
Staszów|1190|50.56,21.17
Kāmayakkavundanpatti|64|9.74,77.32
Gryazovets|855|58.88,40.25
Ugie|305|-31.20,28.23
Río Colorado|1647|-38.99,-64.10
Wolf Trap|644|38.94,-77.29
Urucará|135|-2.54,-57.76
Bījāpur|315|18.79,80.82
Yeni Suraxanı|128|40.43,50.04
Lohr am Main|213|49.99,9.57
Madison|914|40.76,-74.42
Kuthalam|64|11.07,79.56
Nagasu|420|32.93,130.44
Santa Ana Xalmimilulco|180|19.21,-98.38
Künzell|469|50.54,9.72
San Francisco de los Romo|429|22.07,-102.27
Bumpe|1047|7.89,-11.91
Neerpelt|563|51.23,5.44
Mariestad|500|58.71,13.82
Littau|1750|47.05,8.26
Maying|72|33.60,104.85
Grangemouth|489|56.01,-3.72
Harlingen|1485|53.17,5.42
Al Quţayfah|1558|33.74,36.60
Morong|607|14.68,120.27
San Vicente|607|15.29,120.65
Katir|201|30.34,66.92
Portland|131|27.88,-97.32
Midway|322|30.41,-87.01
Ambarakaraka|1411|-13.50,48.87
Cherukunnu|369|12.00,75.29
Chengalam|369|9.60,76.47
Itaeté|111|-12.99,-40.97
Phumĭ Âmpĭl Leu|1940|12.01,105.43
Calatagan|345|13.83,120.63
Scicli|471|36.79,14.70
Tarqui|768|2.11,-75.82
Kuda|1413|25.89,93.74
Logoualé|1025|7.11,-7.55
Strzegom|449|50.96,16.35
Canudos|111|-9.90,-39.03
Brüggen|317|51.24,6.18
Les Sables-d'Olonne|832|46.50,-1.78
Shahrak-e Mohandesī-ye Zerā‘ī|225|35.77,50.96
Ayang-ni|1083|38.25,125.79
Hualin|72|34.83,104.75
Shiwan|1|29.61,105.89
Leça do Bailio|994|41.21,-8.63
Valenzano|854|41.04,16.88
Kilwinning|489|55.65,-4.71
Trubchevsk|671|52.58,33.77
Sukhinichi|802|54.10,35.34
El Dorado|328|6.72,-61.64
Nkhata Bay|1005|-11.61,34.29
Sulphur Springs|131|33.14,-95.60
Jacupiranga|14|-24.69,-48.00
Driouch|556|34.98,-3.38
Novaliches Proper|93|14.72,121.05
Concordia|147|6.05,-75.91
Cage Mazumbo|468|-8.30,14.34
Ryton|30|52.62,-2.35
Maryland City|517|39.09,-76.82
Manatí|2710|18.43,-66.49
Vialonga|579|38.87,-9.08
Pavlovsk|55|59.68,30.43
Bagale|26|-26.07,27.65
Chevvoor|369|10.46,76.21
Vāniyamkulam|369|10.78,76.33
Tepatlaxco de Hidalgo|180|19.08,-97.97
Erwitte|317|51.61,8.34
Buraca|579|38.73,-9.20
Hudiksvall|1803|61.73,17.11
Siloam Springs|1148|36.19,-94.54
Pango Aluquém|468|-8.71,14.46
Drochia|2711|48.04,27.81
Penzberg|213|47.75,11.38
Tevāram|64|9.90,77.28
Phu Kradueng|2305|16.88,101.88
Santiago Tulantepec|981|20.04,-98.36
Belidzhi|508|41.89,48.41
Bembla et Mnara|1658|35.70,10.80
Kukawa|295|12.92,13.57
Mwansabombwe|1262|-9.82,28.76
Saint-Leu-la-Forêt|141|49.02,2.25
Bhiloda|45|23.77,73.25
Fraccionamiento Ciudad Olmeca|670|18.15,-94.55
Aguadilla|2712|18.43,-67.15
Yulong|1|29.55,105.81
Thị Trấn Việt Quang|1515|22.42,104.81
Xiaochangshan|29|39.24,122.72
Hoi Lai Estate|666|22.33,114.15
Sezze|130|41.50,13.06
Radzyń Podlaski|809|51.78,22.62
San Juan de Flores|370|14.27,-87.03
Castel Maggiore|721|44.58,11.36
São Lourenço da Serra|14|-23.85,-46.94
Laem Sing|1620|12.48,102.07
Paropo|119|2.87,98.52
Shāhi|102|28.55,79.32
Kasumi|209|35.63,134.63
Ham Lake|697|45.25,-93.25
Chongoyape|498|-6.64,-79.39
Fonte Boa|135|-2.51,-66.09
La Roda|1252|39.21,-2.16
West Columbia|1379|33.99,-81.07
Frankfort|360|40.28,-86.51
Ardestān|204|33.38,52.37
Phanom Sarakham|2094|13.75,101.35
Siuna|2340|13.73,-84.78
Golitsyno|1027|55.61,36.98
Witzenhausen|469|51.34,9.86
Matsuzaki|1197|35.47,133.90
Petit Grabo|729|5.27,-7.31
Kedia|238|23.79,85.59
Vatra Dornei|1727|47.35,25.37
Saint-Fons|572|45.71,4.85
Jičín|1676|50.44,15.35
Bad Segeberg|995|53.94,10.31
Landerneau|1061|48.45,-4.25
Mount Pleasant|131|33.16,-94.97
Dyer|360|41.49,-87.52
Horodok|931|49.17,26.56
Rye|31|40.98,-73.68
Fort Hunt|644|38.73,-77.06
Nikolayevsk|321|50.03,45.46
Ginsheim-Gustavsburg|469|49.97,8.35
Hakurōmachi|882|40.52,141.31
Bulolo|1788|-7.20,146.64
Leeudoringstad|746|-27.24,26.24
Agudo|217|-29.65,-53.24
Svitavy|1696|49.76,16.47
Ora-dong|604|33.48,126.51
Tonga|748|4.97,10.70
Đinh Văn|979|11.79,108.24
Ea Pốc|663|12.78,108.07
Worcester Park|30|51.38,-0.24
Mount Davis|335|22.28,114.12
Americus|584|32.07,-84.23
Hermitage|198|41.23,-80.45
Simga|315|21.63,81.70
Tô|1302|11.44,-2.23
El Grao|382|39.97,0.01
Ângk Tasaôm|376|11.01,104.67
Buffalo|697|45.17,-93.87
Kandamkunnu|369|11.87,75.58
Ahal|1875|38.22,58.02
Cajueiro|311|-9.40,-36.15
Damme|580|52.52,8.20
Crawfordsville|360|40.04,-86.87
Canovelles|182|41.62,2.28
Qusar|2713|41.43,48.43
Juchitepec de Mariano Rivapalacio|189|19.10,-98.88
Osowa|605|54.43,18.47
Lake Mary|322|28.76,-81.32
Viewpark|489|55.83,-4.06
Wardenburg|580|53.06,8.20
Zherdevka|886|51.85,41.45
Baibli|1025|7.18,-7.30
Grefrath|317|51.34,6.34
Kudāl|13|16.01,73.69
Giruá|217|-28.03,-54.35
Duffel|563|51.10,4.51
Pīshīn|542|26.08,61.75
Bracebridge|103|45.03,-79.32
Sátiro Dias|111|-11.60,-38.58
Lembeni|1086|-3.78,37.62
Monte Negro|546|-10.29,-63.33
Saint-Avertin|1383|47.36,0.74
Loboville|729|6.14,-6.84
Châteaudun|1383|48.07,1.34
Utnūr|42|19.37,78.78
Republic|616|37.12,-93.48
Albemarle|347|35.35,-80.20
San Giovanni Valdarno|756|43.57,11.53
Hindoria|148|23.90,79.57
El Rosario|389|22.99,-105.85
Patos|1929|40.68,19.62
Muswellbrook|51|-32.26,150.89
Sint-Kruis|563|51.21,3.25
Oschatz|530|51.30,13.11
Basford|30|52.97,-1.18
Tongging|119|2.90,98.52
Ankazondandy|237|-18.70,47.78
Alarobia|237|-18.97,47.73
Kampung Machap Baru|520|2.38,102.33
Karimabad|976|36.33,74.66
Tullinge|210|59.20,17.90
Kafia Kingi|1461|9.27,24.42
Baukau|2714|-8.48,126.46
Venilale|2714|-8.64,126.38
Sarigerme|1664|36.72,28.70
Kyazanga|185|-0.38,31.35
Buhesi|1090|0.58,30.21
Manafwa|1563|0.95,34.27
Cherry Hill|644|38.57,-77.27
Betma|148|22.69,75.61
Vellakkinar|64|11.07,76.96
Kappiyara|64|8.25,77.26
San Rafael Tlanalapan|180|19.29,-98.47
Country Walk|322|25.63,-80.43
Makwassie|746|-27.32,25.99
Janakkala|1867|60.90,24.60
Gemert|1038|51.56,5.69
Fléron|1160|50.62,5.68
Dianga|72|34.06,103.21
Horodok|325|49.78,23.65
Pasaia|790|43.33,-1.93
Püspökladány|1151|47.32,21.12
Riverdale|584|33.57,-84.41
Torodi|2218|13.12,1.80
Brad|1861|46.13,22.78
Akwanga|1463|8.91,8.41
Abington|466|42.10,-70.95
Issoire|572|45.54,3.25
Beckingen|1217|49.40,6.70
Belén Gualcho|2715|14.48,-88.80
Phú Đô|34|21.02,105.77
Balaungi|191|30.73,76.69
Vicente Guerrero|578|23.73,-103.98
Balneário Rincão|456|-28.83,-49.24
Dashan|48|23.00,100.11
Hājo|334|26.25,91.53
Sodhri|11|32.46,74.18
Biliri|535|9.87,11.23
Kalabagh|11|32.96,71.55
Thulamahashi|940|-24.72,31.20
Broxburn|489|55.93,-3.47
Tsotsin-Yurt|883|43.24,46.00
Forio|349|40.74,13.86
Floral Park|31|40.72,-73.70
Sangre Grande|2716|10.59,-61.13
Shahrak|2717|34.11,64.31
Chertsey|30|51.39,-0.51
Nakaiburi|745|34.30,135.53
Prosper|131|33.24,-96.80
Gien|1383|47.69,2.63
Walnut Park|79|33.97,-118.23
Kunda dya Baze|642|-8.91,17.05
Kippax|30|53.77,-1.37
Zola Predosa|721|44.49,11.22
Karusi|1908|-3.10,30.16
Māliya|45|23.09,70.76
Gurun|552|5.82,100.47
Ashton|61|-33.83,20.06
Blankenburg|1021|51.79,10.96
Bayeux|1210|49.28,-0.70
Pecan Grove|131|29.63,-95.73
Hövelhof|317|51.82,8.65
Cordenons|1140|45.98,12.70
Machipanda|681|-18.99,32.74
Kombai|64|9.85,77.30
Asāra|102|29.25,77.31
Ban Mo|1873|14.62,100.73
Overland|616|38.70,-90.36
Gansbaai|61|-34.58,19.35
Ferreiros|187|-7.45,-35.24
Corvera de Asturias|944|43.54,-5.89
Budakeszi|1836|47.51,18.93
Oyamazaki|222|34.89,135.68
Grandville|475|42.91,-85.76
Uslar|580|51.66,9.64
Konjic|437|43.65,17.96
Colônia Leopoldina|187|-8.92,-35.72
Hettstedt|1021|51.65,11.51
Candiac|173|45.38,-73.52
Starobilsk|716|49.28,38.91
Four Corners|467|44.93,-122.98
Alsfeld|469|50.75,9.27
Puurs|563|51.07,4.29
Koothappar|64|10.80,78.79
Sunland Park|532|31.80,-106.58
Gentilly|141|48.81,2.34
Mangalmé|2037|12.35,19.61
Château-Thierry|1029|49.05,3.40
Barrio de Peral|621|37.63,-0.99
Kōge|1197|35.41,134.25
River Atuwara|422|6.68,3.14
Pangkham|1200|22.18,99.17
Campanha|110|-21.84,-45.40
Udalguri|334|26.75,92.10
Iperu|422|6.91,3.67
Port-de-Bouc|362|43.41,4.98
Conisbrough|30|53.48,-1.23
Vaso|45|22.66,72.76
Merke|766|42.87,73.20
Shan Chaung|68|16.86,96.09
Bodaybo|491|57.85,114.20
Chānasma|45|23.71,72.11
Boothapandi|64|8.27,77.45
North Liberty|1115|41.75,-91.60
Neustadt in Holstein|995|54.11,10.81
Johnstone|489|55.83,-4.52
Keflavík|2606|64.00,-22.56
Pèrèrè|983|9.80,2.98
Grenchen|2640|47.19,7.40
Burlington|490|39.03,-84.72
Västra Frölunda|500|57.65,11.93
Lijia|1|29.68,106.49
Ciudad de Armería|1307|18.94,-103.96
Olecko|1267|54.03,22.51
Bharanikāvu Tekku|369|9.18,76.56
Baskil|653|38.57,38.82
Parole|517|38.98,-76.55
Vincent|79|34.50,-118.12
Ratekau|995|53.95,10.73
Southchase|322|28.39,-81.38
Ebersbach an der Fils|497|48.72,9.52
Senirkent|1257|38.10,30.55
Mirante do Paranapanema|14|-22.29,-51.91
Ukiah|79|39.15,-123.21
Telfs|1427|47.31,11.07
Trento|860|8.05,126.06
Dilijan|2612|40.74,44.86
Guadalupe|768|2.02,-75.76
Garwolin|178|51.90,21.61
Tecámac de Felipe Villanueva|189|19.71,-98.97
Quixelô|122|-6.25,-39.20
Gagny|729|5.05,-6.74
Assa|1449|28.61,-9.43
Pestovo|1081|58.59,35.80
Pont-à-Celles|1160|50.51,4.37
Freilassing|213|47.84,12.98
Rura|102|26.49,79.90
La Marque|131|29.37,-94.97
Messica|681|-18.99,33.08
L'Assomption|173|45.82,-73.43
Pigüé|514|-37.60,-62.41
Saint-Égrève|572|45.23,5.68
North Arlington|914|40.79,-74.13
La Palma|79|33.85,-118.05
Melenki|770|55.34,41.63
Carmen de Areco|514|-34.38,-59.82
Embalse|143|-32.21,-64.40
Mário Campos|110|-20.06,-44.19
Kazo|1090|-0.07,30.79
Kakumiro|1090|0.78,31.32
Villers-lès-Nancy|930|48.67,6.15
Bunjwah|229|33.15,75.95
Sava|854|40.40,17.55
Nesvizh|1420|53.22,26.68
Isabela|620|10.20,122.99
Villafranca di Verona|978|45.35,10.84
Seagoville|131|32.64,-96.54
Atalaia do Norte|135|-4.37,-70.19
Greater Napanee|103|44.25,-76.95
Brie-Comte-Robert|141|48.69,2.61
Lebanon|360|40.05,-86.47
Barentu|2145|15.11,37.59
Chandia|148|23.66,80.71
Cerejeiras|546|-13.19,-60.81
Busembatia|1563|0.78,33.62
Vijayapuri North|42|16.59,79.32
Mankayan|938|16.86,120.78
Gentbrugge|563|51.04,3.77
Karnapāra|20|23.83,90.26
Clayton|616|38.64,-90.32
Tlokoeng|305|-30.69,28.51
Cerveteri|130|41.99,12.09
Ţāqah|1288|17.05,54.39
Mahires|918|34.53,10.50
Boissy-Saint-Léger|141|48.75,2.51
Khaniādhāna|148|25.03,78.13
Pearl River|31|41.06,-74.02
Thubelihle|747|-26.22,29.29
Zinapécuaro de Figueroa|416|19.86,-100.83
Conyers|584|33.67,-84.02
Zéaglo|1025|6.56,-7.82
Mozarlândia|208|-14.74,-50.57
Rosso|2437|16.51,-15.81
Myrtle Grove|322|30.42,-87.31
Linxi|1|30.41,108.35
Kannampālaiyam|64|11.00,77.10
Bressanone|1501|46.72,11.66
Bar|2718|42.09,19.10
Narragansett|1195|41.45,-71.45
Einsiedeln|2719|47.13,8.75
Pokrov|770|55.92,39.17
Petushki|770|55.93,39.46
Wang Noi|2071|14.23,100.72
Sayō|209|35.00,134.36
Mezgor'e|293|54.05,57.82
Pipraich|102|26.83,83.53
Beaufort|593|5.35,115.75
Tupi Paulista|14|-21.38,-51.57
Carmarthen|752|51.86,-4.31
Kaukauna|534|44.28,-88.27
les Escaldes|2720|42.51,1.53
Guéret|963|46.17,1.87
Santiago Tlacotepec|189|19.22,-99.67
Okrouyo|729|5.76,-6.41
Toma|1921|12.76,-2.90
Bruckmühl|213|47.88,11.91
Akjoujt|2721|19.74,-14.39
Albufeira|1848|37.09,-8.25
Baguim do Monte|994|41.19,-8.54
Binyamina-Giv'at Ada|908|32.52,34.95
Srivaikuntam|64|8.63,77.91
Abhayāpuri|334|26.32,90.69
Azhatebage|75|38.66,77.47
Port Washington|31|40.83,-73.70
Bonito|111|-11.97,-41.27
Sanarate|2485|14.79,-90.20
El Escorial|89|40.58,-4.13
Hoyland Nether|30|53.50,-1.45
New Port Richey|322|28.24,-82.72
Bédiondo|2030|8.63,17.19
Sunel|94|24.37,75.96
Arzgir|664|45.37,44.22
Aurora|346|41.32,-81.35
Unhel|148|23.34,75.56
Sisauli|102|29.41,77.47
Tadley|30|51.35,-1.13
Gnépasso|729|4.98,-7.06
Ivanovo|792|52.15,25.53
Sagalo|1180|12.20,-10.70
Adams Morgan|440|38.92,-77.04
Steinbach|413|49.53,-96.68
Apostolove|329|47.66,33.72
Yakumo|154|42.25,140.27
Slobozhanske|231|49.59,36.52
Locarno|1927|46.17,8.80
Jisr ez Zarqā|908|32.54,34.91
Rutland|2194|43.61,-72.97
Balneário Arroio do Silva|456|-28.99,-49.42
Ulongué|771|-14.72,34.36
Blerick|1492|51.37,6.15
Asbury Park|914|40.22,-74.01
Lake Country|459|50.01,-119.40
Pok Hong|596|22.38,114.20
Marattakara|369|10.47,76.26
Kutchan|154|42.90,140.74
Flakièdougou|1014|8.48,-3.13
San Nicandro Garganico|854|41.84,15.57
San Clemente|913|-13.67,-76.15
Olsberg|317|51.36,8.49
Lutherville-Timonium|517|39.44,-76.61
Sant Just Desvern|182|41.38,2.07
Vadakkēkkād|369|10.66,76.00
Boom|563|51.09,4.37
Riemst|563|50.81,5.60
Domchānch|238|24.47,85.69
Canutama|135|-6.53,-64.38
Gwaram|1163|11.28,9.88
Przeworsk|1169|50.06,22.49
Haftkel|378|31.45,49.53
Ashland|466|42.26,-71.46
Swanscombe|30|51.45,0.31
Hybla Valley|644|38.75,-77.08
Kallar Kahar|11|32.78,72.70
Alcobaça|1454|39.55,-8.98
Kyamahungu|1090|-0.45,30.11
Lianhu|1|29.70,108.44
Molakālumuru|33|14.72,76.75
Minamiminowa|751|35.87,137.98
Nymburk|1854|50.19,15.04
Conceição do Almeida|111|-12.78,-39.17
Gaoulou|729|5.03,-6.15
Daggakraal|747|-27.13,29.98
Chenôve|1305|47.29,5.00
Sinnai|1352|39.30,9.20
Jalda|267|22.19,84.84
Bohuslav|1130|49.55,30.87
Žytkavičy|591|52.22,27.86
Jodiya Bandar|45|22.72,70.28
Dera Colliery Township|267|20.95,85.17
Ōarai|946|36.31,140.58
Lourdes|582|43.09,-0.05
Ljungby|1840|56.83,13.94
Milanówek|178|52.12,20.67
Longmeadow|466|42.05,-72.58
Holalkere|33|14.04,76.18
San Giovanni in Persiceto|721|44.64,11.18
Rakovski|825|42.29,24.97
Salgar|147|5.97,-75.97
Elkton|517|39.61,-75.83
Royston|30|52.05,-0.02
Schiffweiler|1217|49.37,7.13
Lubnjow|1212|51.86,13.95
Dumra|183|26.57,85.52
Benito Juárez|514|-37.67,-59.81
Yoro|1486|15.14,-87.13
Kamiigusa|23|35.72,139.61
Lagoa Real|111|-14.03,-42.14
Preetz|995|54.24,10.28
Mennānyam|369|11.56,75.76
Sonpet|13|19.03,76.47
Binika|267|21.03,83.81
Staphorst|1333|52.65,6.21
Oderzo|978|45.78,12.49
Vermoim|994|41.24,-8.61
Cala|305|-31.52,27.70
Darien|123|3.93,-76.48
Wakuya|298|38.54,141.13
Bahacheve|949|49.01,31.05
Grosse Pointe Woods|475|42.44,-82.91
Dhārni|148|21.55,76.89
Bāngarda|148|22.76,75.80
Santa Lucía|271|10.32,-74.96
Warichaphum|1789|17.29,103.64
Alton|131|26.29,-98.31
Gračanica|437|44.70,18.31
Fort William|489|56.82,-5.11
Thandla|148|23.01,74.58
Salsomaggiore Terme|721|44.82,9.99
Nobres|495|-14.72,-56.33
Pinehurst|347|35.20,-79.47
Ké-Macina|1135|13.96,-5.36
Groves|131|29.95,-93.92
Khuldābād|13|20.01,75.19
Wittenheim|930|47.81,7.33
Wang Saphung|2305|17.30,101.77
Iporã|156|-24.00,-53.70
Elumalai|64|9.87,77.70
Herisau|2722|47.39,9.28
Khetia|13|21.67,74.59
Canteleu|1210|49.44,1.02
General Pinedo|891|-27.33,-61.28
Ujar|2723|40.52,47.65
Orient Heights|466|42.39,-71.00
Bhudgaon|13|16.91,74.60
Daigo|946|36.77,140.35
Santa Juliana|110|-19.31,-47.53
Ōgi|23|35.77,139.77
Choszczno|720|53.17,15.42
Svetogorsk|1689|61.11,28.86
Bad Essen|580|52.32,8.33
Bugaragara|1619|-1.29,30.41
Khusropur|183|25.48,85.38
Wilkinsburg|198|40.44,-79.88
Persianovka|290|47.53,39.42
Wendlingen am Neckar|497|48.67,9.38
Gura Humorului|1727|47.55,25.90
Correia Pinto|456|-27.58,-50.36
Yerkhera|13|21.22,79.19
Manassas Park|644|38.78,-77.47
Willow Grove|198|40.14,-75.12
Orizona|208|-17.03,-48.30
Świdwin|720|53.77,15.78
Wadi Halfa|2003|21.80,31.37
Gatesville|131|31.44,-97.74
Avon Center|346|41.46,-82.02
Kelheim|213|48.92,11.89
Koumpentoum|1353|13.98,-14.57
La Grange|113|41.81,-87.87
Şimleu Silvaniei|2050|47.23,22.80
Mont-Saint-Hilaire|173|45.57,-73.19
Maruim|455|-10.74,-37.08
Lido|978|45.41,12.37
Weener|580|53.17,7.35
Coronel João Sá|111|-10.28,-37.93
Great Bend|719|38.36,-98.76
Kolia|655|9.77,-6.46
Kinarut|593|5.82,116.05
Soba|164|10.98,8.06
Khatīma|571|28.92,79.97
Campinápolis|495|-14.54,-52.80
Dāpoli|13|17.76,73.19
Bari Sādri|94|24.41,74.47
Shively|490|38.20,-85.82
Coelemu|1346|-36.49,-72.70
Highland Springs|644|37.55,-77.33
Baildon|30|53.85,-1.79
Hueytown|1110|33.45,-87.00
Steffisburg|1494|46.78,7.63
Talladega|1110|33.44,-86.11
New Haven|360|41.07,-85.01
Mill Creek East|399|47.84,-122.19
Āsmār|2108|35.03,71.36
Osmaneli|1808|40.36,30.01
Marte|295|12.37,13.83
Dunayivtsi|931|48.89,26.85
Kumārapālaiyam|64|11.50,77.26
Morges|1401|46.51,6.50
Střížkov|282|50.13,14.49
Estrela de Alagoas|311|-9.39,-36.76
Kamachumu|1369|-1.62,31.62
Venëv|609|54.35,38.26
Divnoye|664|45.91,43.35
Kasambya|185|0.43,31.23
Kabilpor|45|20.95,72.96
Galliate|372|45.48,8.70
Kanō|107|34.49,135.64
Koolauloa|780|21.61,-157.93
Middleburg Heights|346|41.36,-81.81
Jalpa de Méndez|775|18.18,-93.06
Mukingo|1335|-1.54,29.56
Haubourdin|1029|50.61,2.99
Crépy-en-Valois|1029|49.23,2.89
Handlová|1977|48.73,18.76
Sinanju|659|39.60,125.61
Stjørdalshalsen|1103|63.47,10.93
Fernie|747|-26.39,30.79
Semender|508|42.99,47.40
Sumidouro|43|-22.05,-42.67
Periyapatti|64|11.21,78.15
Yamjāl|42|17.27,78.58
Dureji|201|25.88,67.30
Ushitsu|626|37.31,137.15
Amizmiz|323|31.22,-8.23
Ṭinṭâne|2423|16.39,-10.17
Rakovník|1854|50.10,13.73
Sashiki|420|32.30,130.50
Carterton|30|51.76,-1.59
Biatorbágy|1836|47.47,18.82
Zeulenroda-Triebes|1099|50.65,11.98
Ezine|1372|39.79,26.34
Rāhon|191|31.05,76.12
Berck-Plage|1029|50.41,1.56
Santa Cruz de la Palma|739|28.68,-17.76
Los Alcázares|621|37.74,-0.85
Vadakāncheri|369|10.66,76.25
Pacific Grove|79|36.62,-121.92
Porthcawl|752|51.48,-3.70
Dhanot|11|29.58,71.75
Bagar|94|28.19,75.50
Kodinsk|299|58.61,99.17
Balneário Gaivota|456|-29.16,-49.58
Tieshan|1|29.69,105.50
Aguazul|1271|5.17,-72.55
Harnoli|11|32.28,71.55
Mitchell|1259|43.71,-98.03
Gornyak|485|51.00,81.47
Stará Ľubovňa|1738|49.30,20.69
Manaveli|464|11.89,79.81
Humble|131|30.00,-95.26
Les Herbiers|832|46.87,-1.02
Ponders End|30|51.64,-0.05
Colorado do Oeste|546|-13.12,-60.54
Greenwood Village|425|39.62,-104.95
Le Hochet|2498|-20.14,57.53
Peniche|1454|39.36,-9.38
Königstein im Taunus|469|50.18,8.47
Manthani|42|18.65,79.67
Yumare|1133|10.60,-68.67
Gradačac|437|44.88,18.43
Yutz|930|49.36,6.19
Malamulele|940|-22.97,30.67
Ouessé|2190|8.49,2.43
Ban Kèngkok|1473|16.44,105.20
La Cruz|389|23.92,-106.89
Fu Cheong Estate|666|22.33,114.15
Al Bawīţī|71|28.35,28.87
Tarancón|1252|40.01,-3.01
Siderno|1221|38.27,16.30
Igaporã|111|-13.77,-42.71
Mount Eden|203|-36.88,174.76
Outreau|1029|50.71,1.59
Żabbar|2367|35.88,14.54
Riegelsberg|1217|49.30,6.93
To Kwa Wan|690|22.32,114.19
Mvurwi|2078|-17.03,30.85
Bryn Mawr-Skyway|399|47.49,-122.24
Vidyavihar|94|28.37,75.58
Zelenogradsk|617|54.96,20.48
Klingenstein|497|48.42,9.91
Neb Sarai|18|28.51,77.20
El Tejar|1636|14.65,-90.79
Ustroń|901|49.72,18.80
Uzhur|299|55.32,89.83
Manūjān|522|27.40,57.50
Erandique|2260|14.24,-88.46
Lakhipur|334|26.03,90.31
Bina|183|26.08,86.63
San Antonio|1851|-17.22,-70.93
Abuyog|977|10.75,125.01
Sarai Sidhu|11|30.59,71.97
Sim|272|54.99,57.70
Candelaria|271|10.46,-74.88
Amstetten|2084|48.12,14.87
Panangad|369|10.27,76.17
Manjīl|513|36.74,49.40
Karabash|272|55.49,60.21
Gossas Village|2240|14.48,-16.11
Cunco|1034|-38.93,-72.03
Orimattila|1495|60.80,25.73
Aboka|682|6.54,-6.82
Palmitos|456|-27.07,-53.16
Spenge|317|52.14,8.48
Elland|30|53.69,-1.84
Chokkanāthapuram|64|9.99,77.36
Badhoevedorp|418|52.34,4.79
Eberbach|497|49.47,8.99
Vohipeno|2139|-22.35,47.83
Dignago|927|6.29,-6.28
Lee On|596|22.43,114.24
Rakhiv|1304|48.05,24.20
Kamatgi|13|16.08,75.81
Carcarañá|337|-32.86,-61.15
Odenthal|317|51.03,7.12
Kataysk|861|56.29,62.58
‘Uyūn al Jiwā’|415|26.50,43.63
Khūtār|102|28.20,80.27
Tilst|909|56.19,10.11
Sātalkheri|94|24.65,76.00
Bradley|113|41.14,-87.86
Kara-Kulja|835|40.63,73.59
Bang Mun Nak|2295|16.03,100.38
Ostrov|2152|50.31,12.94
Karabanovo|770|56.31,38.70
Namwala|1235|-15.75,26.44
Toyoyama|129|35.25,136.91
Yùmén|72|40.29,97.05
Maval|13|18.76,73.44
Kasāra|13|19.65,73.47
Nārāyankher|42|18.03,77.77
Agaram|64|10.44,77.95
Baben|45|21.14,73.10
Berck|1029|50.40,1.60
Salangaippālaiyam|64|11.43,77.57
Füssen|213|47.57,10.70
Vitória do Xingu|215|-2.88,-52.01
Baberu|102|25.55,80.70
Pa Sang|2188|18.53,98.94
San Javier|337|-30.58,-59.93
Terra Preta|14|-22.63,-47.05
Saint-Basile-le-Grand|173|45.53,-73.28
Marbach am Neckar|497|48.94,9.26
Anadyr|2724|64.73,177.51
Calumpang|93|14.62,121.09
Ikalamavony|1146|-21.15,46.58
Govlar|2725|40.95,45.73
Chislehurst|30|51.42,0.07
Baykal’sk|491|51.52,104.14
Bilopillia|982|51.15,34.31
Beylagan|2726|39.78,47.62
Tullamore|318|53.27,-7.49
Northam|940|-24.96,27.27
Old Swan|30|53.41,-2.91
Nikel|804|69.41,30.22
Espumoso|217|-28.72,-52.85
Désarmes|957|18.99,-72.39
Danta|94|27.30,75.19
Bādshāhpur|232|28.39,77.05
Elkridge|517|39.21,-76.71
Zinacatepec|180|18.34,-97.25
Ţūbās|1300|32.32,35.37
Haripād|369|9.28,76.46
Chengala|369|12.50,75.05
Gulgam|229|34.55,74.22
Kbombole|851|14.77,-16.70
Khánh Hải|521|11.59,109.04
Santa María Tulantongo|189|19.53,-98.88
Mayenne|832|48.30,-0.61
Shimo’ochiai|23|35.72,139.70
Malaba|1833|0.64,34.28
Talacogon|860|8.46,125.78
Maullín|1012|-41.62,-73.60
Kanegasaki|892|39.20,141.12
Dan Khun Thot|1467|15.21,101.77
Aberdeen|517|39.51,-76.16
Puerto Esperanza|868|-26.02,-54.61
North Myrtle Beach|1379|33.82,-78.68
São Pedro do Sul|217|-29.62,-54.18
Audincourt|1305|47.48,6.85
Sabanitas|1778|9.35,-79.81
Kuchinda|267|21.74,84.35
Mlalo|725|-4.93,38.93
Esparza|2298|9.99,-84.67
Kompalli|42|17.54,78.49
Husainpur|191|31.31,75.32
Chamgordān|204|32.39,51.34
Lagoa Nova|358|-6.09,-36.47
Kalher|13|19.25,73.02
Nisko|1169|50.52,22.14
Correggio|721|44.77,10.78
Nakanojō|749|36.59,138.84
Ait Yazza|436|30.50,-8.80
Ben Taieb|556|35.04,-3.45
Fortuna|343|-5.73,-44.16
Hude|580|53.11,8.47
Tachiarai|194|33.40,130.62
Diadi|1274|16.73,121.36
Williamstown|914|39.69,-75.00
Saltash|30|50.41,-4.23
Binyamina-Giv‘at ‘Ada|908|32.52,34.94
Ibeto|676|10.49,5.15
Złotoryja|449|51.13,15.92
Prakhon Chai|2420|14.61,103.12
Earlsfield|30|51.44,-0.19
Miyota|751|36.34,138.51
Leduc|245|53.27,-113.55
Malango|2489|-9.42,160.05
Canapi|311|-9.12,-37.60
Toshām|232|28.87,75.92
Porto San Giorgio|1688|43.18,13.79
Çat|407|39.61,40.98
Harare Western Suburbs|1529|-17.84,30.88
Baituo|72|34.85,106.00
Long Beach|1332|30.35,-89.15
Ponmana|64|8.36,77.33
Balma|582|43.61,1.50
Wimborne Minster|30|50.78,-1.98
Pimentel|498|-6.84,-79.93
Peer|563|51.13,5.46
West Ham|30|51.53,0.02
Otsego|697|45.27,-93.59
Boulder City|477|35.98,-114.83
Natividade|43|-21.04,-41.97
Magog|173|45.27,-72.15
Wujia|47|21.77,109.03
Fillmore|79|34.40,-118.92
Montalvo|1116|-1.79,-79.29
Santa Cecília|456|-26.96,-50.43
Sanjan|45|20.19,72.82
Fouriesburg|539|-28.62,28.21
El Torno|167|-18.00,-63.39
Logoysk|1420|54.21,27.85
Chiari|235|45.54,9.93
Lake Wales|322|27.90,-81.59
Hautmont|1029|50.25,3.92
Allerton|30|53.37,-2.89
Bukuru|308|9.79,8.86
Bilsanda|102|28.24,79.95
Venceremos|196|20.55,-100.40
Anchau|164|10.96,8.39
Bou Izakarn|1449|29.18,-9.71
Libres|180|19.47,-97.69
Charqueada|14|-22.51,-47.78
Monte Plata|2574|18.81,-69.78
Anār|522|30.87,55.27
Satipo|639|-11.25,-74.64
Mizil|1226|45.02,26.45
Erskine|489|55.90,-4.45
Çağlayancerit|738|37.75,37.29
Colonia Wanda|868|-25.97,-54.56
Itariri|14|-24.29,-47.17
Łęczyca|478|52.06,19.20
Thap Khlo|2295|16.16,100.60
Zengfu|1|29.51,106.99
Carlet|382|39.23,-0.52
Pedregulho|14|-20.26,-47.48
La Solana|1252|38.94,-3.24
Gaogu|1|29.40,108.07
Lognes|141|48.84,2.63
Leteri|148|24.06,77.41
Wombwell|30|53.52,-1.40
Addison|131|32.96,-96.83
Fengling|1|31.32,109.55
Makuyuni|725|-4.73,38.10
Diksmuide|563|51.03,2.86
Diapaga|1820|12.07,1.79
Passa Quatro|110|-22.39,-44.97
Campo Grande|579|38.75,-9.17
Usagara|296|-2.68,33.00
Ahualulco de Mercado|219|20.70,-103.97
Kirundo|2727|-2.58,30.10
Sant Carles de la Ràpita|182|40.62,0.60
Sassenheim|364|52.23,4.52
Montornès del Vallès|182|41.54,2.27
Bin Jawwād|1584|30.80,18.08
East Riverdale|517|38.96,-76.91
Bad Bentheim|580|52.30,7.16
San Pablo Oztotepec|15|19.19,-99.07
Laurinburg|347|34.77,-79.46
Nova Timboteua|215|-1.21,-47.39
Vettavalam|64|12.11,79.25
Morteẕá Gerd|41|35.60,51.35
Teodoro Schmidt|1034|-38.99,-73.09
Leixlip|318|53.37,-6.50
Shushary|55|59.81,30.38
Hernando|1332|34.82,-89.99
Hayange|930|49.33,6.06
Kellabine|918|34.71,11.21
Hurricane|1107|37.18,-113.29
Ban Houakhoua|1901|20.25,100.45
Bortnychi|99|50.38,30.70
Väståboland|1132|60.30,22.30
Plainfield|1357|41.68,-71.92
Barra de Santa Rosa|383|-6.72,-36.06
Fengping|1|30.83,109.50
Kampung Ayer Molek|520|2.21,102.33
Venustiano Carranza|503|16.34,-92.56
Hanover|198|39.80,-76.98
Pengerang|367|1.37,104.11
Huanuni|1127|-18.29,-66.84
Oulad Tayeb|279|33.95,-5.00
Mile 91|1718|8.47,-12.21
Lithia Springs|584|33.79,-84.66
Boroon|419|8.18,124.18
Mani Mājra|232|30.71,76.84
Butterfly|587|22.38,113.96
Nova Pazova|1108|44.94,20.22
Dom Feliciano|217|-30.70,-52.11
Niederkrüchten|317|51.20,6.22
Kurwai|148|24.12,78.04
Frattaminore|349|40.96,14.27
Maale Iron|1783|32.55,35.18
Las Delicias|160|32.41,-116.94
Aleksandrovsk|326|59.16,57.57
South Hayling|30|50.79,-0.98
Fazhanhe|48|22.33,100.17
Strunino|770|56.37,38.58
Prince Edward|690|22.32,114.18
Taranagar|712|23.97,91.37
Farmingville|31|40.83,-73.03
Mastic|31|40.80,-72.84
Aguelmous|1114|33.16,-5.85
Elghabra|1935|16.65,-12.67
Bilicenii Vechi|2728|47.66,28.05
Minas de Marcona|913|-15.21,-75.11
Verkhnodniprovsk|329|48.66,34.33
Setauket-East Setauket|31|40.93,-73.10
Blackwood|752|51.67,-3.21
Schwarzenberg|530|50.54,12.79
Tergnier|1029|49.66,3.30
Karankasso|352|11.22,-4.64
Harrison|914|40.75,-74.16
Martha Lake|399|47.85,-122.24
Çaşgyn|1275|37.80,61.55
San Juan de Dios|810|9.88,-84.08
Cárdenas|428|22.00,-99.64
Donskoye|664|45.45,41.97
Chai Nat|2729|15.19,100.12
Indianola|1115|41.36,-93.56
Lille|563|51.24,4.82
Daxie|1|30.07,108.11
Malnate|235|45.79,8.88
Skalica|1932|48.84,17.23
Carrières-sous-Poissy|141|48.95,2.04
Mid Levels|335|22.28,114.15
Fortress Hill|2303|22.29,114.19
Pakan|707|1.88,111.68
Aşkale|407|39.92,40.70
Santiago Tuxtla|670|18.47,-95.30
Illzach|930|47.77,7.35
Perry|584|32.46,-83.73
Marsella|625|4.94,-75.74
Kosigi|177|15.86,77.24
Winnie Mandela|539|-28.70,26.46
Angermünde|1212|53.01,14.00
Stapleford|30|52.92,-1.27
Brāhmanān di Bāri|229|32.64,74.91
Zhen’an|1|31.15,108.32
Wangjia|1|29.77,106.70
Jasper|360|38.39,-86.93
Rio do Antônio|111|-14.41,-42.08
Kamigōri|209|34.87,134.36
Kuala Lipis|548|4.18,102.05
Madera|211|29.19,-108.14
Ilovays’k|354|47.92,38.20
Winder|584|33.99,-83.72
Clive|1115|41.60,-93.72
Mamafubedu|539|-27.67,28.13
Magṭa‘ Laḥjar|2591|17.51,-13.09
Sonzacate|1962|13.73,-89.71
Clemson|1379|34.68,-82.84
Santa Barbara|1261|16.00,120.40
Kestel|240|36.51,32.08
Amlash|513|37.10,50.19
Albal|382|39.40,-0.42
Ado-Odo|422|6.60,2.94
Coremas|383|-7.01,-37.95
Condado|187|-7.59,-35.11
Tung Tau Estate|675|22.33,114.19
Tindal|64|11.32,77.67
Beni Khalled|1585|36.65,10.59
Capua|349|41.11,14.21
Moskovskiy|19|55.60,37.36
Seen (Kreis 3)|694|47.48,8.77
Bad Neustadt an der Saale|213|50.32,10.21
Peribán de Ramos|416|19.52,-102.42
Sarıkamış|1638|40.33,42.59
Primeira Cruz|343|-2.51,-43.44
Juan Aldama|1264|24.29,-103.39
Béré|1741|9.32,16.16
Greenwood|1332|33.52,-90.18
Santafé|444|37.19,-3.72
Tavares|322|28.80,-81.73
Obock|2730|11.97,43.29
Majd el Kurūm|1783|32.92,35.25
Mayma|1926|52.00,85.90
Moorreesburg|61|-33.15,18.66
Awuliya|75|43.93,81.69
Great Falls|644|39.00,-77.29
Santa Luzia|383|-6.87,-36.92
Ala-Buka|1489|41.41,71.49
Kalugumalai|64|9.15,77.71
Tīrthahalli|33|13.69,75.25
Jamestown|1518|46.91,-98.71
Siemiatycze|884|52.43,22.86
Heusy|1160|50.57,5.87
Velserbroek|418|52.43,4.66
Phước Hòa|254|12.10,107.12
Efkarpía|850|40.69,22.95
Ajeetgarh|94|27.42,75.82
Turaru|122|-3.60,-39.43
Pont-à-Mousson|930|48.91,6.06
Agios Ioannis Rentis|457|37.96,23.67
Avocado Heights|79|34.04,-117.99
Dänew|1052|39.26,63.18
Kapolei Villages|780|21.34,-158.07
Bo|695|20.67,105.54
City One|596|22.39,114.20
Borovskiy|406|57.04,65.72
Messias|311|-9.38,-35.84
Parvatsar|94|26.89,74.77
Carate Brianza|235|45.68,9.24
Chełmża|821|53.18,18.60
Eden|347|36.49,-79.77
Bay Village|346|41.48,-81.92
Bijelo Polje|2731|43.04,19.75
Lake Butler|322|28.50,-81.57
Nova Olinda|122|-7.09,-39.68
Bela Vista do Paraíso|156|-23.00,-51.19
Atarfe|444|37.22,-3.69
Yulong|72|33.51,105.18
Ban Phra|1394|14.09,101.39
Ochër|326|57.88,54.72
Cugnaux|582|43.54,1.34
Paso de Carrasco|1856|-34.86,-56.05
San Mateo Huitzilzingo|189|19.23,-98.93
Palagiano|854|40.58,17.04
Naciria|1999|36.75,3.83
Magtymguly|1666|38.44,56.28
Éragny|141|49.02,2.10
Somotillo|1468|13.04,-86.91
Noci|854|40.79,17.13
Makakilo City|780|21.35,-158.09
Kachhwa|102|25.21,82.71
Rāmachandrapuran|42|17.51,78.29
Warwick|105|-28.22,152.03
Donghui|48|22.44,99.80
Julianadorp|418|52.89,4.74
Karori|740|-41.28,174.74
Rāmpur|267|21.07,84.34
Westbury|31|40.76,-73.59
Bostonia|79|32.81,-116.94
Sang-e Chārak|2055|35.85,66.44
Sāyla|45|22.55,71.48
Kamenjane|2732|41.95,20.93
Zoukougbeu|682|6.76,-6.86
Ylivieska|1105|64.08,24.55
Mechelen-aan-de-Maas|563|50.97,5.69
Schwechat|2084|48.14,16.48
Staffanstorp|761|55.64,13.21
Djambala|2446|-2.54,14.75
Kawaminami|710|32.18,131.52
Llandudno|752|53.32,-3.83
Seoni Chhapāra|148|22.39,79.54
Even Yehuda|947|32.27,34.89
Mikuriya|1197|35.51,133.50
Ayutla de los Libres|462|16.96,-99.10
Unquillo|143|-31.24,-64.31
Iona|322|26.52,-81.96
Carugate|235|45.55,9.34
Ober-Ramstadt|469|49.83,8.75
Purushottampur|267|19.52,84.89
Suzun|192|53.78,82.32
Cruzília|110|-21.84,-44.81
Piera|182|41.52,1.75
Noisiel|141|48.85,2.62
Putaendo|811|-32.63,-70.72
Nerchinsk|785|51.98,116.59
Bāh|102|26.87,78.59
Dickson|441|36.08,-87.39
Slobozia|1317|46.73,29.70
Urandi|111|-14.77,-42.66
Tocancipá|465|4.97,-73.91
Newport|490|39.09,-84.50
Simití|344|7.96,-73.94
Kanhirode|369|11.92,75.46
Neston|30|51.41,-2.20
Ban Huai Thalaeng|1467|14.98,102.65
Ou Bei Choan|1626|13.77,102.74
Dornakal|42|17.44,80.15
Davorlim|1607|15.27,73.99
Cullman|1110|34.17,-86.84
Vişeu de Sus|1572|47.71,24.43
Bürstadt|469|49.64,8.46
San Luis del Palmar|793|-27.51,-58.56
Morampudi|177|16.98,81.84
Live Oak|131|29.57,-98.34
Clausthal-Zellerfeld|580|51.81,10.34
Tordera|182|41.70,2.72
Todi|1503|42.78,12.41
Kulunda|485|52.56,78.94
Roanoke Rapids|347|36.46,-77.65
Payson|188|34.23,-111.33
Storrs|1357|41.81,-72.25
Ấp Bình Châu|8|10.55,107.55
Sárvár|1777|47.25,16.94
Penha de França|1607|15.52,73.84
Ea T’ling|979|12.59,107.90
Kanchanpur|712|24.04,92.20
Tsimlyansk|290|47.65,42.09
Fukawa|946|35.85,140.15
Velsen-Noord|418|52.47,4.65
Jelcz Laskowice|449|51.02,17.32
Kampong Loyang|52|1.38,103.96
The Dalles|467|45.59,-121.18
Dzaoudzi|2662|-12.78,45.26
Magdalena|514|-35.08,-57.51
Houshan|1|30.83,108.03
Badgām|229|34.02,74.72
Bar|807|49.07,27.67
Gomboussougou|2415|11.43,-0.77
Rio Azul|156|-25.73,-50.80
Pālaiyam|64|10.73,78.14
Pappinivattom|369|10.29,76.16
Los Lunas|532|34.81,-106.73
Kouibly|1025|7.26,-7.24
Qinglong|1|30.78,109.26
Mīrganj|102|28.54,79.21
West Bay|2733|19.38,-81.39
Ribnitz-Damgarten|1170|54.24,12.46
Julau|707|2.02,111.92
Teolândia|111|-13.60,-39.49
Ovruch|971|51.33,28.80
Jupi|187|-8.71,-36.41
Kushālnagar|33|12.46,75.96
Dārāsuram|64|10.95,79.36
Straelen|317|51.44,6.27
Ḩattā|80|24.80,56.13
Sayan|45|21.32,72.88
Pèkon|1200|19.87,97.01
Uchiko|583|33.55,132.65
Santo Cristo|217|-27.82,-54.66
Bandar-e Khamīr|777|26.95,55.59
Junín|639|-11.16,-75.99
Mabama|862|-5.13,32.53
Inhuma|363|-6.67,-41.71
Santomera|621|38.06,-1.05
Dixon|113|41.84,-89.48
Manor Park|30|51.55,0.05
Bellevue|534|44.44,-87.92
Dvůr Králové nad Labem|1676|50.43,15.81
Miguelturra|1252|38.96,-3.89
Romblon|1082|12.58,122.27
Ocna Mureş|1916|46.38,23.85
São João Evangelista|110|-18.55,-42.76
Łomianki|178|52.33,20.89
São Martinho do Bispo|1391|40.21,-8.46
Ribeira de Frades|1391|40.21,-8.48
Millbrook|1110|32.48,-86.36
Nicoya|2154|10.15,-85.45
Benetússer|382|39.42,-0.40
Bang Racham|2597|14.89,100.32
Brownsville|322|25.82,-80.24
Wailuku|780|20.89,-156.51
Rockingham|124|-32.28,115.73
Altdorf bei Nürnberg|213|49.39,11.36
Bhauri|94|24.66,72.91
Veys|378|31.49,48.88
Bevere|563|50.85,3.59
Kāthor|45|21.29,72.94
Warren Township|914|40.61,-74.52
Arenys de Mar|182|41.58,2.55
La Carolina|444|38.28,-3.62
Villukuri|64|8.22,77.37
Solhan|1452|38.97,41.05
Tuzantla|416|19.20,-100.57
Hizan|1819|38.22,42.42
Baie du Tombeau|2498|-20.12,57.49
Kadınhanı|228|38.24,32.21
Houhai|4|22.51,113.93
Bāonlī|94|26.33,76.23
Belëv|609|53.81,36.13
Bagayevskaya|290|47.32,40.38
Port Hedland|124|-20.31,118.61
Orange Walk|2734|18.08,-88.56
Villa Independencia|670|20.06,-97.05
Guamaré|358|-5.11,-36.32
Degtyarsk|216|56.70,60.09
Seaford|31|40.67,-73.49
Borotou-Koro|1592|8.49,-7.18
Tagas|1203|13.17,123.72
Bāntva|45|21.49,70.08
Nizahon II|1025|6.37,-7.40
Shāl|812|35.90,49.77
Chimbel|1607|15.49,73.87
Washougal|399|45.58,-122.35
Changba|1|29.33,107.47
Oyten|580|53.05,9.02
Sucre|836|-1.28,-80.42
Saint-Charles-Borromée|173|46.05,-73.47
Dalkola|65|25.88,87.84
Saint-Pierre-des-Corps|1383|47.39,0.75
Bognonzra|682|6.94,-5.97
Srīvardhan|13|18.05,73.02
Ropczyce|1169|50.05,21.61
Popeşti-Leordeni|2389|44.38,26.17
Uarini|135|-2.99,-65.11
Lauda-Königshofen|497|49.57,9.71
Bandar Tenggara|367|1.87,103.62
Vilattikulam|64|9.13,78.17
Galanta|1932|48.19,17.73
Dallas|467|44.92,-123.32
Putte|563|51.05,4.63
Guochuan|72|34.68,105.81
Neu-Anspach|469|50.32,8.50
Zamora|2735|-4.06,-78.95
Bà Nà|250|15.98,107.98
Alquízar|1852|22.80,-82.58
Leuwiliang|114|-7.12,107.50
Pereiro|122|-6.04,-38.46
Coulommiers|141|48.81,3.08
Tapurah|495|-12.74,-56.51
Karlstadt|213|49.96,9.77
Torredembarra|182|41.15,1.40
Kežmarok|1738|49.14,20.43
Henderson|347|36.33,-78.40
Pátapo|498|-6.73,-79.64
Stallings|347|35.09,-80.69
Lucan|318|53.36,-6.45
River Falls|534|44.86,-92.62
Baraguá|1381|21.68,-78.63
Berkley|475|42.50,-83.18
Mardakan|128|40.49,50.14
Corupá|456|-26.43,-49.24
Aykhal|1041|65.93,111.48
Beverungen|317|51.67,9.37
Udachny|1041|66.43,112.40
Astraviec|759|54.61,25.96
Koratagere|33|13.52,77.24
Lancenigo-Villorba|978|45.71,12.26
Sofrino|1027|56.15,37.93
Kong|655|9.15,-4.61
Tanjia|1|31.46,108.50
Chernyanka|794|50.94,37.82
Drensteinfurt|317|51.80,7.74
Thekkumkara|369|10.28,76.21
Damascus|517|39.29,-77.20
Montesson|141|48.91,2.14
Saint John West|1709|45.26,-66.08
Bommasandra Industrial Area|33|12.82,77.68
Moritake|863|40.10,140.08
Diéhiba|1025|6.90,-7.41
Dure|75|46.51,88.53
Râșnov|993|45.58,25.45
Shelbyville|490|38.21,-85.22
Coscomatepec de Bravo|670|19.07,-97.05
Radomyshl|971|50.50,29.23
Kennedy Street|440|38.96,-77.02
Sayama|222|34.88,135.75
Loimaa|1132|60.85,23.06
Orpington|30|51.37,0.10
Roxbury Crossing|466|42.33,-71.09
Vyazemskiy|494|47.53,134.76
Susanville|79|40.42,-120.65
Lilio|345|14.13,121.44
Ludvika|2200|60.15,15.19
Pataskala|346|40.00,-82.67
Tepeapulco|981|19.79,-98.55
Kanel|2431|15.49,-13.18
Trairão|215|-4.57,-55.94
Roxas|1082|10.32,119.35
Yeşilova|168|38.16,36.26
Bigadiç|1033|39.39,28.13
Novosilikatnyy|485|53.31,83.62
Brusciano|349|40.92,14.42
Soumagne|1160|50.61,5.75
Aramil|216|56.70,60.84
Santa Cruz|2397|12.51,-69.98
Rosário Oeste|495|-14.84,-56.43
Itanhandu|110|-22.30,-44.93
Kudali|369|11.92,75.47
Asso|745|33.70,135.42
Freiberg am Neckar|497|48.93,9.20
Alborada Jaltenco|189|19.66,-99.07
Glória|111|-9.34,-38.25
Wurzen|530|51.37,12.74
Zigon|1020|18.34,95.62
Conchas|14|-23.02,-48.01
Poděbrady|1854|50.14,15.12
Yadagirigutta|42|17.59,78.94
Much|317|50.90,7.40
Bellavista|2083|-7.06,-76.59
Adliswil|694|47.31,8.52
Mijdrecht|743|52.21,4.86
Zimnicea|2222|43.66,25.36
Sereď|1932|48.29,17.73
Wickede|317|51.53,7.62
Saint-Maximin-la-Sainte-Baume|362|43.45,5.86
Pinhalzinho|14|-22.78,-46.59
Salto do Lontra|156|-25.78,-53.31
Mūlanūr|64|10.79,77.71
Boskoop|364|52.08,4.66
Ichhāwar|148|23.03,77.02
Tepalcatepec|416|19.19,-102.85
Wanmu|1|28.63,108.50
Charām|1639|30.76,50.75
Voznesenivka|716|48.08,39.79
Traverse City|475|44.76,-85.62
Muhoroni|715|-0.16,35.20
Dubovka|321|49.06,44.83
South Yuba City|79|39.12,-121.64
Ogawa|577|36.75,140.13
Vakhsh|1112|37.71,68.83
Daru|2736|-9.08,143.21
Santa Teresita|514|-36.54,-56.69
Yongxi|1|29.74,105.98
City Garden|2303|22.29,114.19
Sāram|238|23.76,85.83
Merrifield|644|38.87,-77.23
Ledyard|1357|41.44,-72.01
Alfena|994|41.24,-8.52
Massamagrell|382|39.57,-0.33
Soma|2737|13.43,-15.53
Jugiāl|191|32.37,75.68
Goniāna Mandi|191|30.32,74.91
Phon Charoen|1922|18.03,103.17
Shihui|1|29.57,108.61
Magarao|1203|13.66,123.19
Haslingden|30|53.70,-2.32
Nizhnesortymskiy|877|62.44,71.76
Barrocas|111|-11.53,-39.08
Salesópolis|14|-23.53,-45.85
Virum|285|55.79,12.45
Gangolli|33|13.65,74.67
Safi|2530|31.04,35.47
Ahram|1278|28.88,51.27
Akhisar|91|40.12,29.47
R.S. Pora|229|32.61,74.73
Yashkino|537|55.87,85.43
Arslanbab|1489|41.34,72.93
Athiémé|2132|6.58,1.67
Yamada|892|39.47,141.95
Punata|377|-17.54,-65.83
São Félix do Coribe|111|-13.40,-44.19
Saint-Vincent-de-Paul|173|45.62,-73.65
Gyomaendrőd|1959|46.93,20.83
Bosanska Krupa|437|44.88,16.15
Cambridge|1191|-37.88,175.44
Mangilao Village|2738|13.45,144.80
Sinazongwe|1235|-17.26,27.46
Astara|2739|38.46,48.87
Eggenstein-Leopoldshafen|497|49.09,8.40
Niz-Hajo|334|26.25,91.52
Acajutiba|111|-11.66,-38.02
Oymak|75|47.88,86.99
Fords|914|40.53,-74.32
New Territory|131|29.59,-95.68
Kapolei|780|21.34,-158.06
Kīlattingal|369|8.69,76.79
Bad Laasphe|317|50.93,8.43
Ascheberg|317|51.78,7.62
Khao Wong|2016|16.70,104.09
Taşucu|558|36.32,33.88
Villa Hidalgo|219|21.68,-102.59
Clearlake|79|38.96,-122.63
Schwyz|2719|47.02,8.65
Pointe-à-Pitre|2040|16.24,-61.53
Yelan’|321|50.95,43.74
Tipasa|1942|36.59,2.45
Nowy Tomyśl|559|52.32,16.13
Ganye|632|8.43,12.05
Adjud|1889|46.10,27.18
Kangeyanallur|64|12.95,79.15
McKinleyville|79|40.95,-124.10
Buguda|267|19.81,84.79
Gwoza|295|11.08,13.70
Bad Lippspringe|317|51.78,8.82
Khāpa|13|21.42,78.98
Novhorod-Siverskyi|912|52.01,33.26
Brunswick|1883|43.91,-69.97
Petlāwad|148|23.01,74.80
Soalala|975|-16.10,45.32
Belén|1311|-27.65,-67.03
Mahabalipuram|64|12.62,80.19
Pa|1921|12.67,-3.95
Gayéri|1820|12.65,0.49
Bussolengo|978|45.47,10.85
Catriel|1647|-37.88,-67.79
West Ealing|30|51.51,-0.32
Ghantapada|267|20.93,85.19
Giaginskaya|1382|44.86,40.07
Dieburg|469|49.90,8.85
Puebla|160|32.57,-115.35
Mlangali|1535|-9.78,34.52
El Palmar|1225|14.65,-91.58
Leninsk|321|48.70,45.20
Highview|490|38.14,-85.62
Bogovinje|2732|41.92,20.92
Xiping|72|34.61,105.11
Chiengi|1262|-8.66,29.16
Gorjī-ye Soflá|132|36.36,59.66
Trbovlje|2740|46.15,15.05
Palmers Green|30|51.62,-0.11
Ciénega de Flores|288|25.95,-100.17
Tetla|1723|19.44,-98.10
Sultan Pur|18|28.50,77.16
Bennekom|1238|52.00,5.68
Kenmore|31|42.97,-78.87
Totteridge|30|51.63,-0.20
Rondebosch|61|-33.96,18.48
Meruoca|122|-3.54,-40.45
Rabinal|1902|15.09,-90.49
Lormi|315|22.27,81.70
Blaydon-on-Tyne|30|54.96,-1.71
Marchienne-au-Pont|1160|50.41,4.40
Ottakkadai|64|9.96,78.19
Belvedere Park|584|33.75,-84.27
Ripon|79|37.74,-121.12
Burwood|53|-37.85,145.12
Rossville|517|39.34,-76.49
Biritinga|111|-11.62,-38.80
Depew|31|42.90,-78.69
Ajaokuta|611|7.56,6.65
Ad Dindar|1004|13.20,34.17
Seven Oaks|1379|34.05,-81.15
Chom Bueng|1509|13.62,99.59
Triunfo|187|-7.84,-38.10
Mirano|978|45.49,12.11
Noyon|1029|49.58,3.00
Wilmington Island|584|32.00,-80.97
Parlier|79|36.61,-119.53
Gates-North Gates|31|43.17,-77.70
América Dourada|111|-11.46,-41.44
Cetinje|2741|42.39,18.91
Lüderitz|2519|-26.65,15.15
Erawan|2305|17.30,101.95
Sant Agustí|658|39.55,2.60
Korwai|148|24.12,78.04
Corigliano Scalo|1221|39.63,16.51
East Rancho Dominguez|79|33.90,-118.20
Al Qawāsim|2287|32.18,13.06
Kora|1256|-1.61,29.45
Bang Saphan|1469|11.21,99.51
Khāsh|2092|31.53,62.79
Tavira|1848|37.13,-7.65
Sarykemer|766|43.01,71.51
Kenda|65|23.20,86.51
Presidente Dutra|111|-11.30,-41.99
Crucecita|988|15.77,-96.14
Pupri|183|26.47,85.70
Āyikudi|64|9.00,77.34
Karamuck|369|10.48,76.10
Southwest Waterfront|440|38.88,-77.02
Sinfin|30|52.88,-1.49
Dologon|419|7.84,125.04
Natchez|1332|31.56,-91.40
Shchuchyn|759|53.60,24.75
Bella Vista|547|-27.03,-65.30
Cloverly|517|39.11,-77.00
Kōzan|274|34.58,133.05
Solec Kujawski|821|53.08,18.23
Newton|1115|41.70,-93.05
Shrivardhan|13|18.05,73.00
Saligram|33|13.50,74.71
Toyoda|869|35.02,136.67
Garot|148|24.32,75.65
Głuchołazy|1458|50.32,17.38
Lamont|79|35.26,-118.91
Santa Bárbara|2120|14.92,-88.24
Técpan de Galeana|462|17.22,-100.63
Paraty|43|-23.22,-44.71
Phek|926|25.67,94.50
Uchkeken|1491|43.95,42.52
Sorada|267|19.76,84.43
Villanova|130|41.96,12.76
Kizhariyūr|369|11.50,75.68
Paris 01 Louvre|141|48.86,2.34
East Brainerd|441|35.00,-85.15
La Falda|143|-31.09,-64.48
Vidigal|43|-22.99,-43.24
Setsan|68|16.81,96.11
Shadwell|30|51.51,-0.06
Chirpan|1496|42.20,25.33
Piratininga|14|-22.41,-49.13
Domalanoan|1261|16.00,120.21
Juruá|135|-3.48,-66.07
Vandalia|346|39.89,-84.20
Rio Linda|79|38.69,-121.45
Krems an der Donau|2084|48.41,15.61
Głowno|478|51.96,19.72
Soledade|383|-7.06,-36.36
Pokola|2216|1.41,16.32
East Longmeadow|466|42.06,-72.51
Ramsey|914|41.06,-74.14
General Acha|1603|-37.38,-64.60
Trindade|456|-27.59,-48.52
Pochep|671|52.93,33.45
Lwengo|185|-0.42,31.41
Phú Lộc|212|9.43,105.74
Markaz-e Woluswalī-ye Āchīn|942|34.13,70.71
Betulia|147|6.11,-75.98
Doma|1463|8.39,8.36
West Park|322|25.98,-80.20
Kenora|103|49.77,-94.49
Imerimandroso|1952|-17.43,48.58
Holambra|14|-22.63,-47.06
Alta|2742|69.97,23.27
Greeneville|441|36.16,-82.83
Kontiolahti|1772|62.76,29.85
Polyarnyye Zori|804|67.37,32.50
Kiskőrös|1570|46.62,19.29
Ōno|892|40.29,141.63
Sanyang|1634|13.27,-16.76
Villanueva del Pardillo|89|40.49,-3.96
Kharhiāl|267|20.29,82.76
Isanlu-Itedoijowa|611|8.27,5.84
Mount Vernon|113|38.32,-88.90
Sooke|459|48.37,-123.73
Rekhasim|908|32.75,35.10
Adelphi|517|39.00,-76.97
Brackenheim|497|49.08,9.07
Coishco|853|-9.02,-78.62
Tirunāgeswaram|64|10.96,79.43
Guéyo|729|5.69,-6.07
Inokura|194|33.80,130.68
Mexborough|30|53.49,-1.29
Čakovec|2743|46.38,16.43
Naraini|148|25.19,80.47
Lālpur|45|22.19,69.96
Kocaali|902|41.05,30.85
Kyzyl-Suu|1726|42.34,78.01
San Andrés Xecul|1593|14.90,-91.48
Amīngarh|33|16.06,75.95
Hatton|1559|6.89,80.60
Cambuci|43|-21.58,-41.91
Künzelsau|497|49.28,9.68
Panth Pīplia|148|24.20,75.01
Front Royal|644|38.92,-78.19
Weston|534|44.89,-89.55
Kabompo|875|-13.59,24.20
Capela|311|-9.41,-36.07
Usehat|102|27.80,79.24
Bange|769|37.56,139.82
Tangancícuaro de Arista|416|19.89,-102.21
Newport Pagnell|30|52.09,-0.72
Paradise|2661|10.65,-61.36
Mani|1820|13.26,-0.21
Kauhava|1884|63.10,23.07
Ramos|607|15.67,120.64
Babo-Pangulo|607|15.08,120.52
Spanish Springs|477|39.65,-119.71
Ālūr|64|8.19,77.36
La Unión|728|1.60,-77.13
Yiu Tung Estate|2303|22.28,114.22
Fort Leonard Wood|616|37.71,-92.16
Sabou|1302|12.07,-2.23
Alvinópolis|110|-20.11,-43.05
Maşīrah|1842|20.65,58.87
Duxbury|466|42.04,-70.67
Espiye|1474|40.95,38.70
Sterling|113|41.79,-89.70
Echuca|53|-36.14,144.75
Pachperwa|102|27.51,82.64
Jebel|1666|39.63,54.24
Williamsburg|644|37.27,-76.71
San Rafael Arriba|810|9.88,-84.07
Boguchar|306|49.93,40.55
Somerton|188|32.60,-114.71
Three Lakes|322|25.64,-80.40
Thilogne|2431|15.92,-13.66
Vilnyansk|431|47.95,35.44
Bolhrad|350|45.68,28.62
Baeiapur|102|26.47,83.86
Xalatlaco|189|19.18,-99.41
Cisnădie|1417|45.72,24.15
Sumbal|229|34.23,74.65
Tamaru|869|34.48,136.63
Tamarana|156|-23.72,-51.10
Trossingen|497|48.08,8.64
La Trinité|1687|14.74,-60.96
Makindu|2579|-2.28,37.82
Găeşti|1881|44.72,25.32
Rocca di Papa|130|41.77,12.70
Berja|444|36.85,-2.95
Auburndale|322|28.07,-81.79
Frutillar|1012|-41.12,-73.06
Jabal os Saraj|1550|35.12,69.24
Santiago de María|2060|13.48,-88.47
Ar Rayāyinah|2287|32.03,12.36
Engkilili|707|1.14,111.67
Ighram|1244|36.46,4.51
Larkhall|489|55.73,-3.97
Montichiari|235|45.41,10.40
Dysselsdorp|61|-33.58,22.44
Berkovitsa|2131|43.24,23.13
Brignoles|362|43.41,6.06
Sakaki|751|36.47,138.18
Kompienga|1820|11.08,0.72
Gloversville|31|43.05,-74.34
Cehegín|621|38.09,-1.80
Hereford|131|34.82,-102.40
Brasilândia de Minas|110|-17.01,-46.01
Shanto|1142|7.02,37.86
Cēsis|2744|57.31,25.27
Puerto Salgar|465|5.46,-74.65
Suluktu|2328|39.94,69.57
Kinna|500|57.51,12.69
Eggertsville|31|42.96,-78.80
Qarqīn|2009|37.42,66.04
Farato|2745|13.40,-14.22
Ocotlán de Morelos|988|16.79,-96.68
Guareí|14|-23.37,-48.18
Andorinha|111|-10.34,-39.84
Alto Lucero|670|20.95,-97.44
Tulchyn|807|48.67,28.87
Batavia|31|43.00,-78.19
Avon|141|48.40,2.72
Mahanje|904|-9.93,35.33
Dionísio Cerqueira|456|-26.25,-53.64
Nakhon Luang|2071|14.46,100.61
Empuluzu|747|-26.30,30.77
Rotselaar|563|50.95,4.72
Béjar|876|40.39,-5.76
Ūn|102|29.58,77.26
Misrikh|102|27.43,80.53
Campo de Criptana|1252|39.40,-3.12
Kāveripatnam|64|12.42,78.22
Wallan|53|-37.42,144.98
Ahwa|45|20.76,73.69
Ząbkowice Śląskie|449|50.59,16.81
Weißwasser|530|51.50,14.64
Kartuzy|605|54.33,18.20
Torres Novas|2091|39.48,-8.54
Dumas|131|35.87,-101.97
Nuuk|2746|64.18,-51.72
Belmopan|2570|17.25,-88.76
Avarua|2747|-21.21,-159.78
Tórshavn|2748|62.01,-6.77
Basseterre|2749|17.30,-62.72
Pago Pago|2750|-14.28,-170.70
Basse-Terre|2040|16.00,-61.73
Mariehamn|2751|60.10,19.93
Kralendijk|2752|12.15,-68.27
Harewood|459|49.15,-123.95
Road Town|2753|18.43,-64.62
Saint George's|2754|12.05,-61.75
Palikir|2755|6.92,158.16
Valletta|2367|35.90,14.51
Funafuti|2756|-8.52,179.19
Saint-Pierre|2757|46.78,-56.18
Gustavia|2758|17.89,-62.85
Marigot|2759|18.07,-63.08
Vaduz|2760|47.14,9.52
Lobamba|1790|-26.47,31.20
San Marino|2761|43.94,12.45
Cockburn Town|2506|21.46,-71.14
Longyearbyen|2762|78.22,15.65
Stanley|2763|-51.69,-57.86
The Valley|2764|18.22,-63.06
Ciudad de la Paz|2765|1.59,10.82
Philipsburg|2766|18.03,-63.05
Flying Fish Cove|2767|-10.42,105.68
Mata-Utu|2768|-13.28,-176.17
Yaren|2769|-0.55,166.93
Hagåtña|2770|13.48,144.75
Brades|2771|16.79,-62.21
Hamilton|2772|32.29,-64.78
Kingston|2773|-29.05,167.97
Vatican City|2774|41.90,12.45
Jamestown|2775|-15.92,-5.72
Alofi|2776|-19.05,-169.92
West Island|2777|-12.16,96.82
Liberpolis|1795|45.77,18.88
Adamstown|2778|-25.07,-130.10
Port-aux-Français|2779|-49.35,70.22
Grytviken|2780|-54.28,-36.51
Thomas Magena home|1553|-0.77,34.75
Plymouth|2781|16.71,-62.21
Ngerulmud|2782|7.50,134.62`;
