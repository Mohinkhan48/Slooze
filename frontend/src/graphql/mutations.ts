import { gql } from "@apollo/client";

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      id
      name
      role
      country
      email
    }
  }
`;

export const CREATE_ORDER = gql`
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(input: $input) {
      id
      status
      amount
    }
  }
`;

export const ADD_ITEM_TO_ORDER = gql`
  mutation AddItemToOrder($input: AddOrderItemInput!) {
    addItemToOrder(input: $input) {
      id
      amount
      items {
        id
        quantity
        subtotal
        menuItem {
          id
          name
          price
        }
      }
    }
  }
`;
export const CHECKOUT_ORDER = gql`
  mutation CheckoutOrder($orderId: Int!) {
    checkoutOrder(orderId: $orderId) {
      id
      status
    }
  }
`;

export const CANCEL_ORDER = gql`
  mutation CancelOrder($orderId: Int!) {
    cancelOrder(orderId: $orderId) {
      id
      status
    }
  }
`;

export const ADD_PAYMENT_METHOD = gql`
  mutation AddPaymentMethod($input: CreatePaymentMethodInput!) {
    addPaymentMethod(input: $input) {
      id
      name
      type
    }
  }
`;

export const CREATE_RESTAURANT = gql`
  mutation CreateRestaurant($name: String!, $country: String!) {
    createRestaurant(input: { name: $name, country: $country }) {
      id
      name
    }
  }
`;

export const DELETE_RESTAURANT = gql`
  mutation DeleteRestaurant($id: Int!) {
    deleteRestaurant(id: $id) {
      id
    }
  }
`;

export const CREATE_MENU_ITEM = gql`
  mutation CreateMenuItem($name: String!, $price: Float!, $restaurantId: Int!) {
    createMenuItem(input: { name: $name, price: $price, restaurantId: $restaurantId }) {
      id
      name
    }
  }
`;

export const DELETE_MENU_ITEM = gql`
  mutation DeleteMenuItem($id: Int!) {
    deleteMenuItem(menuItemId: $id) {
      id
    }
  }
`;
