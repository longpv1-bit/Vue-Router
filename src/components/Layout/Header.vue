<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
      <a class="navbar-brand" href="#">Navbar</a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link to="/" class="nav-link" aria-current="page"
              >Home</router-link
            >
            <!-- <a class="nav-link active" aria-current="page" href="#">Home</a> -->
          </li>
          <li class="nav-item">
            <router-link :to="{ name: 'contact' }" class="nav-link" href="#"
              >contact us</router-link
            >
          </li>
          <li class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Product
            </a>
            <ul class="dropdown-menu">
              <li>
                <router-link to="/product-list" class="dropdown-item" href="#"
                  >Product list</router-link
                >
              </li>
              <li>
                <router-link to="/product" class="dropdown-item" href="#"
                  >Product detail</router-link
                >
              </li>
            </ul>
          </li>
        </ul>
        <form class="d-flex" role="search">
          <a class="nav-link" aria-disabled="true">Login</a>
        </form>
      </div>
    </div>
  </nav>
</template>
