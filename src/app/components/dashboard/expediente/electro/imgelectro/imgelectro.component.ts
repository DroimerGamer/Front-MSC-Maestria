import { Component, Input, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ElectroService } from '../electro.service';
import { Imgecg } from 'src/app/shared/model/imgecg';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-imgelectro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './imgelectro.component.html',
  styleUrl: './imgelectro.component.scss'
})
export class ImgelectroComponent implements OnInit{
  @Input() data: any;
  imgs:Imgecg[] = [];
  constructor(private modal: NgbModal, private servelectro:ElectroService){}

  ngOnInit(): void {
    this.servelectro.getImgbyId(this.data.id).subscribe(res=>{
      this.imgs = res;
    }, error=>{
      console.error(error);
    });
  }

  close(){
    this.modal.dismissAll();
  }
}

