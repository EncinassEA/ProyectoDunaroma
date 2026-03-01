import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterLink } from '@angular/router';
import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';
import { firebaseConfig } from '../config/firebase-config';



const appFirebase = initializeApp(firebaseConfig);
export const storage = getStorage(appFirebase);
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('duna-aroma');
}
