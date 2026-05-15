
var config = {
  address: "0.0.0.0", // Essential for any device to connect, even the same PC sometimes
  port: 8080,
  basePath: "/",
  ipWhitelist: [],


	useHttps: false,			// Support HTTPS or not, default "false" will use HTTP
	httpsPrivateKey: "",	// HTTPS private key path, only require when useHttps is true
	httpsCertificate: "",	// HTTPS Certificate path, only require when useHttps is true

	language: "en",
	locale: "en-US",  

	logLevel: ["INFO", "LOG", "WARN", "ERROR"], 
	timeFormat: 12,
	units: "imperial",

	modules: [

	
		{
			module: "alert",
		},

		{
			module: "updatenotification",
			//position: "top_bar"//
		},
		
		
//xxxxxxxxxxxxx CALENDAR xxxxxxxxxxxx//
//xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx//
{
      module: "calendar",
      //position: "top_left",//
      config: {
		fetchInterval: 700000, // 10 minutes in milliseconds 
		pastDaysCount: 11,
        broadcastPastEvents: true, // <= IMPORTANT to see past events
		calendars: [
		             {
            url: "https://calendar.google.com/calendar/ical/b59def0cdf9ffa1a7d9d66fcaebf16855c08624d3e6b430731525e3d27c022b9%40group.calendar.google.com/private-1bfcb8c540f9dbbc89fca0494ee8c04c/basic.ics",
            symbol: [],
			name: "Magic Mirror", // <= RECOMMENDED to assign name
            color: "blue", // <= RECOMMENDED to assign color*/
            },
		  {
            url: "https://calendar.google.com/calendar/ical/f879cf72b8eeab74d965d1e3243df7bed062f92700fa9d5b78a0a18a7cefa2f9%40group.calendar.google.com/private-08bc85c226108d6b60cf58624a13fccd/basic.ics",
            symbol: [],
			name: "Fun Calendar", // <= RECOMMENDED to assign name
            color: "red", // <= RECOMMENDED to assign color*/
          
          },


        ]
      }
    },

{
        module: "MMM-CalendarExt3",
		position: "upper_third",
        title: "",
		config: {
		mode: "month",
		headerTitleOptions: { month: "long", year: "numeric" },
		instanceId: "basicCalendar",
        locale: 'us',
		showWeekNumber: false,
		maxEventLines: 5,
	   //dynamicWeekHeight: true,//
        firstDayOfWeek: 0,
        calendarSet: ['Magic Mirror', 'Fun Calendar'],
		weatherNotification: "OPENWEATHER_FORECAST_WEATHER_UPDATE",
		useWeatherTemp: true,
		displayWeatherTemp: true,

	
eventTransformer: (ev) => {
  if (ev.title.toLowerCase().includes('oab') || ev.title.toLowerCase().includes('olivia')) {
    ev.color = "#0AB8C4"; // Cyan for Olivia
  }
  else if (ev.title.toLowerCase().includes('jackson') || ev.title.toLowerCase().includes('jack')) {
    ev.color = "#C4120A"; // Red for Jack
  }
    else if (ev.title.toLowerCase().includes('twins') || ev.title.toLowerCase().includes('twins')) {
    ev.color = "#C5F527"; // Neon for Twins
  }
    else if (ev.title.toLowerCase().includes('chris') || ev.title.toLowerCase().includes('christopher')) {
    ev.color = "#3FBD2A"; // Green for Chris
  }
    else if (ev.title.toLowerCase().includes('ben') || ev.title.toLowerCase().includes('benjamin')) {
    ev.color = "#405AB8"; // Blue for Ben
  }
      else if (ev.title.toLowerCase().includes('ben') || ev.title.toLowerCase().includes('benjamin')) {
    ev.color = "#7619A6"; // Purple for Family
  }
  
  return ev;
}
		
}
},
 
 {
			module: "clock",
			position: "top_bar",
			classes: "clock-date-only",
			config: {
			/*dateFormat: "dddd\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0MMMM Do ",
			*/
			dateFormat: "dddd, MMMM Do, YYYY",
			displayType: "digital"
			}
			},
			
			{
			module: "clock",
			position: "top_bar",
			classes: "clock-time-only",
			config: {
			  displaySeconds: false,
			timeFormat: 12, // Keep 12-hour format
			showPeriod: false, // This hides the am/pm indicator
			displayType: "digital"
		}
		},

		
		{
  			module: "helloworld",
 			 //position: "top_bar",//
  			config: {
    			text: "PRACTICE REGION"
			}
		},
		

		
//xxxxxxxxxxxxx WEATHER xxxxxxxxxxxx//
 //XXXXXXXXXXX OPEN WEATHER API URL xxxxxxxxxxxxx//
 
 {
    module: "MMM-OpenWeatherForecast",
    position: "top_center",
    header: "",
    config: {
      apikey: "73b9ce5a43030a246fc604141500f3df",
      latitude: 30.362169,
      longitude: -90.062469,
	  /*updateInterval: "20",*/
      units: "imperial",
      iconset: "3c",
      colored: true,
      concise: true,
      showFeelsLikeTemp: true,
      showCurrentConditions: true,
      showSummary: true,
      showExtraCurrentConditions: true,
      extraCurrentConditions: {
        highLowTemp: true,
        precipitation: true,
        sunrise: false,
        sunset: false,
        wind: true,
        barometricPressure: false,
        humidity: true,
        dewPoint: false,
        uvIndex: false,
        visibility: false
      },
      forecastLayout: "tiled",
      forecastHeaderText: "",
      hourlyForecastTableHeaderText: "By the hour",
      showHourlyForecast: true,
      showHourlyTableHeaderRow: true,
      hourlyForecastInterval: 1,
      maxHourliesToShow: 4,
      hourlyExtras: {
        precipitation: true,
        wind: false,
        barometricPressure: false,
        humidity: false,
        dewPoint: false,
        uvIndex: false,
        visibility: false
      },
     dailyForecastTableHeaderText: "Throughout the week",
      showDailyForecast: true,
      showDailyTableHeaderRow: true,
      maxDailiesToShow: 4,
      dailyExtras: {
        precipitation: true,
        sunrise: false,
        sunset: false,
        wind: false,
        barometricPressure: false,
        humidity: false,
        dewPoint: false,
        uvIndex: false
      },
  
  
    }
  },
  
 
 //  https://api.openweathermap.org/data/3.0/onecall?lat=30.362169&lon=-90.062469&appid=73b9ce5a43030a246fc604141500f3df  //
 
    





 //XXXXXXXXXXXX___CalendarExt3Agenda____xxxxxxxxxx//
//XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX//

{
  module: "MMM-CalendarExt3Agenda",
  position: "bottom_right",
  header: "",
  config: {
    instanceId: "googleApiCal",
    locale: 'en-us',
    firstDayOfWeek: 0,
    startDayIndex: -1,
	onlyEventDays: 8,
    endDayIndex: 8,
    calendarSet: ['Magic Mirror', 'Fun Calendar'],
   
  }
},


 //XXXXXXXXXXXX___MODULE CHORES____xxxxxxxxxx//
//XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX//
{
  module: "MMM-Chores",
 position: "bottom_left",
  header: "Child Labor",
  config: {
    updateInterval: 80 * 1000,
    adminPort: 5003,
    openaiApiKey: "your-openApi-key here",
    pushoverApiKey: "your-pushover-api-key",
    pushoverUser: "your-pushover-user-key",
    login: false,
    users: [
      { username: "admin", password: "secret", permission: "write" },
      { username: "steve", password: "", permission: "regular" }, //leave password empty for no password
      { username: "viewer", password: "viewer", permission: "read" }
    ],
    settings: "unlocked", //  set a 6 digit pin like "000000" to lock settings popup with a personal pin, change 000000 to any 6 digit password you want, or comment this out to lock settings completly
// other options can be set in the admin portal
    levelTitles: [
    // titles for every 10 levels
      "Junior",
      "Apprentice",
      "Journeyman",
      "Experienced",
      "Expert",
      "Veteran",
      "Master",
      "Grandmaster",
      "Legend",
      "Mythic"
    ],
    customLevelTitles: {
      NameOfTheUser: [
        "10 euro game giftcard",
        "Movie Night Voucher",
        "Dinner at Favorite Restaurant",
        "Weekend Brunch Voucher",
        "Gadget Accessory (e.g. Headphones)",
        "Spa or Relaxation Package",
        "Adventure Experience Voucher",
        "Weekend trip",
        "Adventureland",
        "Travel destination"
      ]
    }
  }
},

{
    module: 'on-this-day',
    position: 'top_right',
    config: {
           updateInterval: 60*1000,
	       animationSpeed: 1000,
	       interests: ["history", "film-tv", "sport"]
            }
	    
},

//XXXXXXXXXXXX___GEMINI____xxxxxxxxxx//
//XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX//

//XXXXXXXXXXXX___WEBCAM____xxxxxxxxxx//
//XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX//
 
//XXXXXXXXXXXX___PAGES____xxxxxxxxxx//
//XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX// 

//XXXXXXXXXXXX___GEMINI____xxxxxxxxxx//
//XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX//
 
//XXXXXXXXXXXX___MODULE DRAG AND DROP REGIONS____xxxxxxxxxx//
//XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX//
/*{
			module: "MMM-ModulePosition",
			position: "fullscreen_below",
		},*/


		
	]
};

/*************** DO NOT EDIT THE LINE BELOW ***************/
if (typeof module !== "undefined") { module.exports = config; }


