

import React from 'react';
import { Card, CardContent, CardMedia, Typography, Box } from '@mui/material';
import CustomBtn from '../../Components/CustomBtn';
import EastIcon from '@mui/icons-material/East';
import PreviewIcon from '@mui/icons-material/Preview';
import Rating from '@mui/material/Rating';
import { Link } from 'react-router-dom';

const ProductCard = ({
    productName,
    productImage,
    price,
    oldPrice,
    discountBadge,
    hotBadge,
    rating,
    onViewDetails,
    onAddToCart,
    detailsLink,
}) => {
    return (
        <Card sx={{ width: 300, borderRadius: 2, overflow: 'hidden', transition: 'box-shadow 0.3s', '&:hover': { boxShadow: 6 }, }}>
            {/* Product Image Container */}
            <Box sx={{ position: 'relative', height: 250 }}>
                <CardMedia
                    component="img"
                    image={productImage}
                    alt={productName}
                    sx={{
                        p: 4,
                        backgroundColor: "#fff",
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.3s',
                        '&:hover': { transform: 'scale(1.07)' },
                    }}
                />
                {/* Discount Badge */}
                {hotBadge && (
                    <CustomBtn
                        label="HOT"
                        color="success"
                        sx={{
                            position: 'absolute',
                            top: 15,
                            left: 10,
                            height: "30px",
                            fontSize: "13px",
                            p: 1,
                        }}
                    />
                )}
                {discountBadge && (
                    <CustomBtn
                        label={discountBadge}
                        color="error"
                        sx={{
                            position: 'absolute',
                            top: 15,
                            right: 10,
                            height: "30px",
                            fontSize: "13px",
                            p: 1,
                        }}
                    />
                )}
            </Box>
            <CardContent sx={{ p: 2 }}>
                {/* Product Title */}
                <Typography
                    component={Link}
                    to={detailsLink || '/'}
                    sx={{
                        fontSize: '20px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        transition: 'color 0.3s',
                        '&:hover': { color: 'primary.main' },
                        textDecoration: 'none',
                    }}
                >
                    {productName}
                </Typography>
                {/* Price Section */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Typography variant="h5" color="primary"> ${price} </Typography>
                    {oldPrice && (
                        <Typography
                            variant="body2"
                            sx={{ textDecoration: 'line-through', color: 'gray' }}
                        >
                            ${oldPrice}
                        </Typography>
                    )}
                </Box>
                {/* Rating */}
                <Rating name="size-small" defaultValue={rating || 0} size="small" />
                {/* Action Buttons */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <CustomBtn
                        variant="outlined"
                        label="View Details"
                        fullWidth
                        endIcon={<EastIcon />}
                        onClick={onViewDetails}
                    />
                    <CustomBtn
                        variant="outlined"
                        label="Add to Cart"
                        fullWidth
                        endIcon={<PreviewIcon />}
                        onClick={onAddToCart}
                    />
                </Box>
            </CardContent>
        </Card>
    );
};

export default ProductCard;

// uae in other component


// import React from 'react';
// import ProductCard from './ProductCard';
// import sampleImage from '../../assets/AllproductsImg/pro (1).png';

// const productData = [
//   {
//     productName: 'Zoom Soccer Cleats',
//     productImage: sampleImage,
//     price: 1167,
//     oldPrice: 1459,
//     discountBadge: '-20% OFF',
//     hotBadge: true,
//     rating: 4,
//     detailsLink: '/product/1',
//     onViewDetails: () => console.log('View details clicked for product 1'),
//     onAddToCart: () => console.log('Add to cart clicked for product 1'),
//   },
//   {
//     productName: 'Air Running Shoes',
//     productImage: sampleImage,
//     price: 999,
//     oldPrice: 1299,
//     discountBadge: '-15% OFF',
//     hotBadge: false,
//     rating: 5,
//     detailsLink: '/product/2',
//     onViewDetails: () => console.log('View details clicked for product 2'),
//     onAddToCart: () => console.log('Add to cart clicked for product 2'),
//   },
// ];

// const ProductList = () => {
//   return (
//     <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
//       {productData.map((product, index) => (
//         <ProductCard key={index} {...product} />
//       ))}
//     </div>
//   );
// };

// export default ProductList;
