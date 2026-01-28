import { Hono } from 'hono';
import { renderer } from './renderer';

const app = new Hono();

app.use(renderer);

app.get('/', (c) => {
  return c.render(<h1>How Bizarre!</h1>);
});

app.get('/k', async (c) => {
  const response = await fetch('https://fakestoreapi.com/products');
  const products = (await response.json()) as any[];

  return c.json(products);

  // return c.render(
  //   <div>
  //     <h1>Products</h1>
  //     <ul>
  //       {products.map((product: any) => (
  //         <li key={product.id}>
  //           {product.title} - ${product.price}
  //         </li>
  //       ))}
  //     </ul>
  //   </div>
  // );
});

app.get('/api/data', (c) => {
  return c.json({ 'z': 'y' });
});

export default app;
