import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {

  constructor(private http: HttpClient) { }

  getWeather(city: string) {
    const url = `https://api.weatherapi.com/v1/current.json?key=${environment.apiKey}&q=${city}`;
    return this.http.get(url);
  }

}
