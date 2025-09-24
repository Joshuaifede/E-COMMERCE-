document.addEventListener("DOMContentLoaded", () => {
  const wrapper = document.querySelector(".slidderwrapper");
  const menuitems = document.querySelectorAll(".menuitem");

  const product = [
    {
      id: 1,
      title: "Air Force",
      price: 119,
      colors: [
        {
          code: "black",
          image: "./img/air.png",
        },
        {
          code: "darkblue",
          image: "./img/air2.png",
        },
      ],
    },
    {
      id: 2,
      title: "Air Jordan",
      price: 149,
      colors: [
        {
          code: "lightgray",
          image: "./img/jordan.png",
        },
        {
          code: "green",
          image: "./img/jordan2.png",
        },
      ],
    },
    {
      id: 3,
      title: "Blazer",
      price: 109,
      colors: [
        {
          code: "lightgray",
          image: "./img/blazer.png",
        },
        {
          code: "darkblue",
          image: "./img/blazer2.png",
        },
      ],
    },
    {
      id: 4,
      title: "Crater",
      price: 129,
      colors: [
        {
          code: "black",
          image: "./img/crater.png",
        },
        {
          code: "darkblue",
          image: "./img/crater2.png",
        },
      ],
    },
    {
      id: 5,
      title: "Hippie",
      price: 99,
      colors: [
        {
          code: "gray",
          image: "./img/hippie.png",
        },
        {
          code: "black",
          image: "./img/hippie2.png",
        },
      ],
    },
  ];

  let choosenProduct = product[0];

  const currentProductImg = document.querySelector(".productImg");
  const currentProductTitle = document.querySelector(".productTitle");
  const currentProductPrice = document.querySelector(".productPrice");
  const currentProductColors = document.querySelectorAll(".productColor");
  const currentProductSizes = document.querySelectorAll(".size");

  function updateProductDetails(productObj) {
    if (currentProductTitle && currentProductPrice && currentProductImg) {
      currentProductTitle.textContent = productObj.title;
      currentProductPrice.textContent = "$" + productObj.price;
      currentProductImg.src = productObj.colors[0].image;
    }

    // Update color swatches
    const colorContainer = document.querySelector(".colors");
    // Clear existing color swatches
    colorContainer.innerHTML = "";

    // Create new color swatches for current product
    productObj.colors.forEach((color, idx) => {
      const colorDiv = document.createElement("div");
      colorDiv.className = "productColor";
      colorDiv.style.backgroundColor = color.code;

      colorDiv.addEventListener("click", () => {
        currentProductImg.src = color.image;
        const allColors = document.querySelectorAll(".productColor");
        allColors.forEach((c) => c.classList.remove("activeColor"));
        colorDiv.classList.add("activeColor");
      });

      colorContainer.appendChild(colorDiv);
    });
  }

  // Menu click handler
  menuitems.forEach((item, index) => {
    item.addEventListener("click", (event) => {
      event.preventDefault();
      wrapper.style.transform = `translateX(${-100 * index}vw)`;
      choosenProduct = product[index];
      updateProductDetails(choosenProduct);
    });
  });

  // Size selection
  currentProductSizes.forEach((size) => {
    size.addEventListener("click", () => {
      currentProductSizes.forEach((s) => {
        s.style.backgroundColor = "white";
        s.style.color = "black";
      });
      size.style.backgroundColor = "black";
      size.style.color = "white";
    });
  });

  // Payment modal
  const productButton = document.querySelector(".productButton");
  const payment = document.querySelector(".payment");
  const close = document.querySelector(".close");

  productButton?.addEventListener("click", () => {
    payment.style.display = "flex";
  });

  close?.addEventListener("click", () => {
    payment.style.display = "none";
  });

// Initialize first product
updateProductDetails(choosenProduct);
  // Initialize first product
  updateProductDetails(choosenProduct);
});
