export interface PayProduct {
  pay_product:   Wanliu[];
  first_wanliu:  Wanliu;
  second_wanliu: Wanliu;
}

export interface Wanliu {
    pay_item: Pay[];
    desc:     null;
    pay_id?:     string;
}

export interface Pay {
    tip:        string;
    hours:      string;
    price:      string;
    pay_id:     string;
    trade_type: number;
}
