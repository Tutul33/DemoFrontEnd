
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { GlobalMethods } from '../models/javascriptMethods';

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {

  constructor(private http: HttpClient) {}

  loadConfig(): Promise<void> {

    return firstValueFrom(
      this.http.get<any>('/assets/config.json')
    ).then(config => {

      GlobalMethods.setConfig(config);

      console.log('Application runtime configuration initialized.');

    }).catch(error => {

      console.error('Failed to load runtime configuration:', error);

      throw error;
    });
  }
}
