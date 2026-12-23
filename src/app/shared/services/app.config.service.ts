
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { GlobalMethods } from '../models/javascriptMethods';

@Injectable({
  providedIn: 'root'
})


export class AppConfigService {

  constructor(private http: HttpClient) {}

  async loadConfig(): Promise<void> {

    const configUrl = `${window.location.origin}/assets/config.json`;

    console.log('CONFIG URL:', configUrl);

    try {

      const config = await firstValueFrom(
        this.http.get<any>(configUrl)
      );

      console.log('CONFIG RESPONSE:', config);

      console.log('BEFORE SET CONFIG');

      GlobalMethods.setConfig(config);

      console.log('AFTER SET CONFIG');

      console.log('API HOST:', GlobalMethods.ApiHost());

    } catch (error) {

      console.error('CONFIG INITIALIZATION ERROR:', error);

      throw error;
    }
  }
}

