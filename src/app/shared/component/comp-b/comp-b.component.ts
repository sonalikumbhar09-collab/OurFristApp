import { Component, Input, OnInit } from '@angular/core';
import { Iadmission, Ibooking, Icart, IclassSchedule, Iconference, Icourse, IecommerceOrder, Iemployee, Ienrollment, IguestBook, Iinvoice, Imeeting, Imovie, Iorder, IorderNow, IpatientRecord, Iplaylist, Iproduct, IproductSell, IrestuarantOrder, Ishipment, Istudent, Iticket, Itrasaction, ItrasactionBank } from '../models/interfaces';

@Component({
  selector: 'app-comp-b',
  templateUrl: './comp-b.component.html',
  styleUrls: ['./comp-b.component.scss']
})
export class CompBComponent implements OnInit {
  @Input() getMeeting!:Imeeting;
  @Input() getStudent!: Istudent;
  @Input() getEmployee!: Iemployee;
  @Input() getBooking!: Ibooking;
  @Input() getCourse!: Icourse;
  @Input() getOrder!: Iorder;
  @Input() getPlaylist!: Iplaylist;
  @Input() getEnrollment!: Ienrollment;
  @Input() getPatientRecord!: IpatientRecord;
  @Input() getTransaction!: Itrasaction;
  @Input() getProduct!: Iproduct;
  @Input() getMovie!: Imovie;
  @Input() getShipment!: Ishipment;
  @Input() getAdmission!: Iadmission;
  @Input() getConference!: Iconference;
  @Input() getInvoice!: Iinvoice;
  @Input() getOrderNow!: IorderNow;
  @Input() getTicket!: Iticket;
  @Input() getTransactionBank!: ItrasactionBank;
  @Input() getProductSell!: IproductSell;
  @Input() getGuestBook!: IguestBook;
  @Input() getCart!: Icart;
  @Input() getRestaurantOrder!: IrestuarantOrder;
  @Input() getClassSchedule!: IclassSchedule;
  @Input() getEcommerceOrder!: IecommerceOrder;


  constructor() { }

  ngOnInit(): void {
  }

}
