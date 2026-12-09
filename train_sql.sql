
users (id, name)

orders (id, user_id, amount)


select users.name, sum(orders.amount)
from users
join orders on users.id = orders.user_id
group by users.name, users.id
order by sum(orders.amount) desc
limit 1;

