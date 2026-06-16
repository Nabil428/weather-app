import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Weather } from '../../../shared/models/weather.model';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  private baseUrl = environment.apiUrl;
  private apiKey = environment.apiKey;

  constructor(private http: HttpClient) {}

  getWeather(city: string): Observable<Weather> {
    const url = `${this.baseUrl}/current.json?key=${this.apiKey}&q=${city}`;
    return this.http.get<Weather>(url);
  }
}

