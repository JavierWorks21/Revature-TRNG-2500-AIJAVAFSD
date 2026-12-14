//Task 1
enum Direction {
    Up,
    Down,
    Left,
    Right
}

console.log(Direction.Up)
console.log(Direction.Down)
console.log(Direction.Left)
console.log(Direction.Right)

//Task 2
enum Priority {
    Low = 1,
    Medium,
    High,
}

enum HTTPStatus {
    OK = 200,
    NotFound = 404,
    ServerError = 500
}

console.log(`${Priority.Low} ${Priority.Medium} ${Priority.High} | ${HTTPStatus.NotFound}`);

//Task 3
console.log(Direction[2]);
console.log("Saved vale 3 means:", Priority[3]);

//Task 4
function isUrgent(priority : Priority){
    if (priority === Priority.Medium || priority === Priority.High ){
        return true;
    } else {
        return false;
    }
}

console.log(isUrgent(Priority.High))
console.log(isUrgent(Priority.Low))


//Task 5
enum OrderStatus {
    Pending = "PENDING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED"
}

let status : OrderStatus

status = OrderStatus.Pending;
console.log(status)
//status = "SHIPPED"
status = OrderStatus.Shipped;
console.log(status)

//Task 6
function getMessages(s :OrderStatus) : string {
    switch(s){
        case OrderStatus.Pending : return "Your order is being prepared";
        case OrderStatus.Shipped : return "Your order is on the way";
        case OrderStatus.Delivered : return "Your order has arrived";
    }
}

console.log(getMessages(OrderStatus.Shipped));

//Task 7
console.log(Object.values(OrderStatus))
console.log(Object.keys(Direction))
console.log(Object.keys(Direction).filter(key => isNaN(Number(key))))

//Task 8
function toOrderStatus(input: string): OrderStatus | undefined {
    return Object.values(OrderStatus).find(status => status === input);
}

console.log("8.", toOrderStatus("DELIVERED"), toOrderStatus("LOST"));
