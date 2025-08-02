class LinkedList {
  // tail = null;

  head = null;

  append(value) {
    if (this.head == null) {
      const node = new Node(value);
      this.head = node;
    } else {
      let tmp = this.head;
      while (tmp.nextNode != null) {
        tmp = tmp.nextNode;
      }
      tmp.nextNode = new Node(value, null);
    }
  }
  prepend(value) {
    let tmp = this.head;
    this.head = new Node(value, null);
    this.head.nextNode = tmp;
  }
  isEmpty() {
    if (this.head == null) return true;
    else return false;
  }
  size() {
    if (this.head == null) return 0;
    else {
      let tmp = this.head;
      let count = 1;
      while (tmp.nextNode != null) {
        tmp = tmp.nextNode;

        count++;
      }
      return count;
    }
  }
  Head() {
    if (this.head == null) {
      return "no head";
    } else {
      return this.head;
    }
  }
  tail() {
    let tmp = this.head;
    while (tmp.nextNode != null) {
      tmp = tmp.nextNode;
    }
    return tmp;
  }

  at(index) {
    let tmp = this.head;
    if (index == 0) {
      return this.head;
    }
    for (let i = 0; i < index + 1; i++) {
      tmp = tmp.nextNode;
    }
    return tmp;
  }
  pop() {
    let tmp = this.head;
    //while (tmp.nextNode != null) {
    //tmp = tmp.nextNode;

    // }
    //   tmp = null;
    // return this.head;
    for (let i = 0; i < this.size() - 2; i++) {
      tmp = tmp.nextNode;
    }
    let aux = tmp.nextNode;
    tmp.nextNode = null;

    return aux;
  }
  contains(value) {
    let tmp = this.head;
    while (tmp != null) {
      if (tmp.value == value) {
        return true;
      }

      tmp = tmp.nextNode;
    }

    return false;
  }
  find(value) {
    let tmp = this.head;
    let count = 0;
    while (tmp != null) {
      if (tmp.value == value) {
        return count;
      }
      count++;
      tmp = tmp.nextNode;
    }
    return null;
  }
  toString() {
    let tmp = this.head;
    let string = "";
    while (tmp != null) {
      string += `( ${tmp.value} ) ->`;

      tmp = tmp.nextNode;
    }
    string += " null";
    return string;
  }
}

class Node {
  value = null;
  nextNode = null;
  constructor(value, nextNode) {
    this.value = value;
    this.nextNode = nextNode;
  }
}
const list = new LinkedList();
list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.prepend("turtle");
console.log(list);
console.log(list.find("turtle"));
console.log(list.toString());
