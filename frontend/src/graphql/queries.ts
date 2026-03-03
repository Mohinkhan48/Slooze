import { gql } from "@apollo/client";

export const GET_RESTAURANTS = gql`
  query GetRestaurants {
    restaurants {
      id
      name
      country
    }
  }
`;

export const GET_RESTAURANT_MENU = gql`
  query GetRestaurantMenu($restaurantId: Int!) {
    restaurantMenu(restaurantId: $restaurantId) {
      id
      name
      price
    }
  }
`;

export const GET_ORDER = gql`
  query GetOrder($id: Int!) {
    order(id: $id) {
      id
      status
      amount
      restaurant {
        id
        name
      }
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
export const GET_PAYMENT_METHODS = gql`
  query GetPaymentMethods {
    paymentMethods {
      id
      name
      type
    }
  }
`;

export const GET_ALL_ORDERS_ADMIN = gql`
  query GetAllOrdersAdmin {
    allOrders {
      id
      status
      amount
      createdAt
      user {
          name
          email
      }
      restaurant {
          name
      }
      items {
          menuItem {
              name
          }
          quantity
      }
    }
  }
`;

export const GET_ALL_RESTAURANTS_ADMIN = gql`
  query GetAllRestaurantsAdmin {
    restaurants {
      id
      name
      country
    }
  }
`;

export const GET_MY_ORDERS = gql`
  query GetMyOrders {
    myOrders {
      id
      status
      amount
      restaurant {
        id
        name
      }
      createdAt
    }
  }
`;
