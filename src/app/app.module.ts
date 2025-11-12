import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ProductComponent } from './product/product.component';
import { CompAComponent } from './shared/component/comp-a/comp-a.component';
import { CompBComponent } from './shared/component/comp-b/comp-b.component';
import { CompCComponent } from './shared/component/comp-c/comp-c.component';

@NgModule({
  declarations: [
    AppComponent,
    ProductComponent,
    CompAComponent,
    CompBComponent,
    CompCComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
