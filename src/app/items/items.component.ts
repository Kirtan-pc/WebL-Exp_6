import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Post } from '../api.service';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './items.component.html',
  styleUrl: './items.component.css'
})
export class ItemsComponent implements OnInit {
  posts: Post[] = [];

  constructor(private apiService: ApiService) {}

  async ngOnInit() {
    this.posts = await this.apiService.getPosts();
  }
}
