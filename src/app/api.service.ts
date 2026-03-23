import { Injectable } from '@angular/core';

export interface Post {
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  async getPosts(): Promise<Post[]> {
    try {
      const response = await fetch(this.apiUrl);
      const posts: Post[] = await response.json();
      return posts.slice(0, 10); // Display only 10 items as expected
    } catch (error) {
      console.error('Error fetching data:', error);
      return [];
    }
  }
}
