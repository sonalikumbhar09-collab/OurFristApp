import { Component, Input, OnInit } from '@angular/core';
import { Iperson } from '../models/comp-c';

@Component({
  selector: 'app-comp-c',
  templateUrl: './comp-c.component.html',
  styleUrls: ['./comp-c.component.scss']
})
export class CompCComponent implements OnInit {
  @Input() getPerson! : Iperson

  constructor() { }

  ngOnInit(): void {
  }

}
