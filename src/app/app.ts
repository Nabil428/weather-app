import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { WeatherService } from './services/weather.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {

  city = '';
  weatherData: any = null;

  // Dependency Injection
  constructor(
    private weatherService: WeatherService
  ) { }

  searchWeather() {

    if (!this.city) return;

    this.weatherService
      .getWeather(this.city)
      .subscribe({
        next: (data) => {

          this.weatherData = data;
          console.log(data);

        },
        error: (error) => {

          console.log(error);

        }
      });
  }
}
