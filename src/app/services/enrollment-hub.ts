import {
  Injectable,
  inject
} from '@angular/core';

import {
  HubConnection,
  HubConnectionBuilder,
  LogLevel
} from '@microsoft/signalr';

import { EnrollmentStore } from '../store/enrollment.store';

@Injectable({
  providedIn: 'root'
})
export class EnrollmentHubService {

  private readonly store =
    inject(EnrollmentStore);

  private readonly hubConnection: HubConnection =
    new HubConnectionBuilder()

      .withUrl(
        'http://localhost:5000/hubs/enrollments',
        {
          withCredentials: false
        }
      )

      .configureLogging(
        LogLevel.Information
      )

      .withAutomaticReconnect()

      .build();

  async connect(): Promise<void> {

    this.hubConnection.on(
      'StatusUpdated',
      (
        id: string,
        status:
          'Pending'
          | 'Approved'
          | 'Rejected'
      ) => {

        console.log(
          'SignalR StatusUpdated:',
          id,
          status
        );

        this.store.updateStatus(
          id,
          status
        );
      }
    );

    if (
      this.hubConnection.state ===
      'Disconnected'
    ) {

      await this.hubConnection.start();

      console.log(
        'SignalR connected!'
      );
    }
  }
}