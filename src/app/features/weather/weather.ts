import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../../core/services/weather.service';
import { Weather } from '../../../shared/models/weather.model';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weather.html',
  styleUrls: ['./weather.scss']
})
export class WeatherComponent {

  city: string = '';
  weatherData?: Weather;
  errorMessage: string = '';
  loading: boolean = false;

  constructor(private weatherService: WeatherService) {}

  searchWeather() {
    if (!this.city) {
      this.errorMessage = 'Please enter a city name';
      return;
    }

    this.loading = true;
    this.weatherData = undefined;
    this.errorMessage = '';

    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.errorMessage = '';
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'City not found or API error';
        this.weatherData = undefined;
        this.loading = false;
      }
    });
  }

  clearData() {
    this.weatherData = undefined;
    this.errorMessage = '';
    this.city = '';
  }
}
