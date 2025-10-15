const url = 'https://weather-by-api-ninjas.p.rapidapi.com/v1/weather?lat=8.98&lon=5.76';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '29bf335f3cmshe2d914c77f68985p168ccajsnc3c161dde997',
		'x-rapidapi-host': 'weather-by-api-ninjas.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.text();
	console.log(result);
} catch (error) {
	console.error(error);
}
