import { NgFor } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SanckbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-form5',
  templateUrl: './form5.component.html',
  styleUrls: ['./form5.component.scss']
})
export class Form5Component implements OnInit {

  constructor(private _snackbar : SanckbarService) { }


  @ViewChild('reviewform')reviewform!: NgForm
  ngOnInit(): void {
  }

  onsubmtReview(){
    if(this.reviewform.valid){
      this._snackbar.openSnackBar(`REVIEW SUBMITTED`);
      this.reviewform.reset()

    }
    else{
      this.reviewform.form.markAllAsTouched()
    }

  }

}
