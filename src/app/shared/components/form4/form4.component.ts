import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SanckbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-form4',
  templateUrl: './form4.component.html',
  styleUrls: ['./form4.component.scss']
})
export class Form4Component implements OnInit {

  @ViewChild('loanForm')loanForm !: NgForm

  constructor(private _sanckbar : SanckbarService) { }

  ngOnInit(): void {
  }


  onApplyLoan(){
    if(this.loanForm.valid){
      this._sanckbar.openSnackBar(`Applied for loan successfully...!!`);
      this.loanForm.reset()

    }
    else{
      this.loanForm.form.markAllAsTouched()
    }

  }
}
